package org.fraportal.app.data.repository

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.withContext
import org.fraportal.app.data.local.FraDatabase
import org.fraportal.app.data.model.Claimant
import org.fraportal.app.data.model.FraClaim
import org.fraportal.app.data.model.SyncQueueItem
import org.fraportal.app.data.model.UserDocument
import org.fraportal.app.data.remote.FirestoreSyncService

class FraRepository(
    private val database: FraDatabase,
    private val firestoreSync: FirestoreSyncService = FirestoreSyncService()
) {
    private val claimantDao = database.claimantDao()
    private val claimDao = database.claimDao()
    private val documentDao = database.documentDao()
    private val syncQueueDao = database.syncQueueDao()

    fun getClaimantsFlow(userId: String): Flow<List<Claimant>> {
        return claimantDao.getClaimantsByUserFlow(userId)
    }

    fun getClaimsFlow(userId: String): Flow<List<FraClaim>> {
        return claimDao.getClaimsByUserFlow(userId)
    }

    fun getDocumentsFlow(userId: String): Flow<List<UserDocument>> {
        return documentDao.getDocumentsByUserFlow(userId)
    }

    suspend fun saveClaimant(claimant: Claimant, isOnline: Boolean) = withContext(Dispatchers.IO) {
        // Save to local Room first (Immediate offline responsiveness)
        claimantDao.insertClaimant(claimant.copy(isSynced = isOnline))

        if (isOnline) {
            try {
                firestoreSync.saveClaimantToCloud(claimant)
                claimantDao.insertClaimant(claimant.copy(isSynced = true))
            } catch (e: Exception) {
                // Queue for background sync
                syncQueueDao.enqueue(
                    SyncQueueItem(
                        collectionPath = "claimants",
                        documentId = claimant.claimantId,
                        action = "UPSERT",
                        payloadJson = claimant.claimantId
                    )
                )
            }
        } else {
            syncQueueDao.enqueue(
                SyncQueueItem(
                    collectionPath = "claimants",
                    documentId = claimant.claimantId,
                    action = "UPSERT",
                    payloadJson = claimant.claimantId
                )
            )
        }
    }

    suspend fun saveClaim(claim: FraClaim, isOnline: Boolean) = withContext(Dispatchers.IO) {
        claimDao.insertClaim(claim.copy(isSynced = isOnline))

        if (isOnline) {
            try {
                firestoreSync.saveClaimToCloud(claim)
                claimDao.insertClaim(claim.copy(isSynced = true))
            } catch (e: Exception) {
                syncQueueDao.enqueue(
                    SyncQueueItem(
                        collectionPath = "claims",
                        documentId = claim.claimId,
                        action = "UPSERT",
                        payloadJson = claim.claimId
                    )
                )
            }
        } else {
            syncQueueDao.enqueue(
                SyncQueueItem(
                    collectionPath = "claims",
                    documentId = claim.claimId,
                    action = "UPSERT",
                    payloadJson = claim.claimId
                )
            )
        }
    }

    suspend fun saveDocument(doc: UserDocument, isOnline: Boolean) = withContext(Dispatchers.IO) {
        documentDao.insertDocument(doc.copy(isSynced = isOnline))

        if (isOnline) {
            try {
                firestoreSync.saveDocumentToCloud(doc)
                documentDao.insertDocument(doc.copy(isSynced = true))
            } catch (e: Exception) {
                // Ignore transient errors
            }
        }
    }

    /**
     * Bidirectional Cloud Synchronization: Pull all remote claimants & claims into Room
     */
    suspend fun performFullCloudSync(userId: String): Result<Unit> = withContext(Dispatchers.IO) {
        try {
            // 1. Fetch remote claimants
            val remoteClaimants = firestoreSync.fetchClaimantsFromCloud()
            claimantDao.insertAll(remoteClaimants.map { it.copy(isSynced = true) })

            // 2. Fetch remote claims for each claimant
            for (claimant in remoteClaimants) {
                val remoteClaims = firestoreSync.fetchClaimsForClaimant(claimant.claimantId)
                claimDao.insertAll(remoteClaims.map { it.copy(isSynced = true) })
            }

            // 3. Fetch remote documents
            val remoteDocuments = firestoreSync.fetchDocumentsFromCloud()
            documentDao.insertAll(remoteDocuments.map { it.copy(isSynced = true) })

            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun getDashboardStats(userId: String): Map<String, Int> = withContext(Dispatchers.IO) {
        mapOf(
            "totalClaimants" to claimantDao.getCountByUser(userId),
            "draftClaims" to claimDao.getDraftCount(userId),
            "completedClaims" to claimDao.getCompletedCount(userId),
            "documents" to documentDao.getDocumentCount(userId)
        )
    }

    companion object {
        @Volatile
        private var INSTANCE: FraRepository? = null

        fun getInstance(context: Context): FraRepository {
            return INSTANCE ?: synchronized(this) {
                val db = FraDatabase.getInstance(context)
                val instance = FraRepository(db)
                INSTANCE = instance
                instance
            }
        }
    }
}
