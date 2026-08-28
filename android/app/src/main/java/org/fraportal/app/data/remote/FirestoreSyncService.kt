package org.fraportal.app.data.remote

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.SetOptions
import kotlinx.coroutines.tasks.await
import org.fraportal.app.data.model.Claimant
import org.fraportal.app.data.model.FraClaim
import org.fraportal.app.data.model.UserDocument

/**
 * Service to connect directly to the shared Firestore database
 * Paths mirror the Web Application:
 * - users/{userId}
 * - users/{userId}/claimants/{claimantId}
 * - users/{userId}/claimants/{claimantId}/claims/{claimId}
 * - users/{userId}/documents/{docId}
 */
class FirestoreSyncService(
    private val firestore: FirebaseFirestore = FirebaseFirestore.getInstance(),
    private val auth: FirebaseAuth = FirebaseAuth.getInstance()
) {

    private fun getCurrentUserId(): String {
        return auth.currentUser?.uid ?: throw IllegalStateException("User not authenticated")
    }

    suspend fun fetchClaimantsFromCloud(): List<Claimant> {
        val uid = getCurrentUserId()
        val snapshot = firestore.collection("users").document(uid)
            .collection("claimants")
            .get()
            .await()

        return snapshot.documents.mapNotNull { doc ->
            try {
                Claimant(
                    claimantId = doc.getString("claimantId") ?: doc.id,
                    userId = doc.getString("userId") ?: uid,
                    name = doc.getString("name") ?: "",
                    fatherHusbandName = doc.getString("fatherHusbandName"),
                    village = doc.getString("village"),
                    panchayat = doc.getString("panchayat"),
                    tehsil = doc.getString("tehsil"),
                    district = doc.getString("district"),
                    state = doc.getString("state") ?: "Jammu & Kashmir",
                    mobile = doc.getString("mobile"),
                    status = doc.getString("status") ?: "ACTIVE",
                    createdAt = doc.getString("createdAt") ?: "",
                    updatedAt = doc.getString("updatedAt"),
                    isSynced = true
                )
            } catch (e: Exception) {
                null
            }
        }
    }

    suspend fun saveClaimantToCloud(claimant: Claimant) {
        val uid = getCurrentUserId()
        val data = hashMapOf(
            "claimantId" to claimant.claimantId,
            "userId" to uid,
            "name" to claimant.name,
            "fatherHusbandName" to (claimant.fatherHusbandName ?: ""),
            "village" to (claimant.village ?: ""),
            "panchayat" to (claimant.panchayat ?: ""),
            "tehsil" to (claimant.tehsil ?: ""),
            "district" to (claimant.district ?: ""),
            "state" to (claimant.state ?: "Jammu & Kashmir"),
            "mobile" to (claimant.mobile ?: ""),
            "status" to claimant.status,
            "createdAt" to claimant.createdAt,
            "updatedAt" to (claimant.updatedAt ?: claimant.createdAt)
        )
        firestore.collection("users").document(uid)
            .collection("claimants").document(claimant.claimantId)
            .set(data, SetOptions.merge())
            .await()
    }

    suspend fun deleteClaimantFromCloud(claimantId: String) {
        val uid = getCurrentUserId()
        firestore.collection("users").document(uid)
            .collection("claimants").document(claimantId)
            .delete()
            .await()
    }

    suspend fun fetchClaimsForClaimant(claimantId: String): List<FraClaim> {
        val uid = getCurrentUserId()
        val snapshot = firestore.collection("users").document(uid)
            .collection("claimants").document(claimantId)
            .collection("claims")
            .get()
            .await()

        return snapshot.documents.mapNotNull { doc ->
            try {
                FraClaim(
                    claimId = doc.getString("claimId") ?: doc.id,
                    claimantId = doc.getString("claimantId") ?: claimantId,
                    userId = doc.getString("userId") ?: uid,
                    formType = doc.getString("formType") ?: "FORM_A",
                    status = doc.getString("status") ?: "DRAFT",
                    formData = doc.getString("formData") ?: "{}",
                    createdAt = doc.getString("createdAt") ?: "",
                    updatedAt = doc.getString("updatedAt"),
                    isSynced = true
                )
            } catch (e: Exception) {
                null
            }
        }
    }

    suspend fun saveClaimToCloud(claim: FraClaim) {
        val uid = getCurrentUserId()
        val data = hashMapOf(
            "claimId" to claim.claimId,
            "claimantId" to claim.claimantId,
            "userId" to uid,
            "formType" to claim.formType,
            "status" to claim.status,
            "formData" to claim.formData,
            "createdAt" to claim.createdAt,
            "updatedAt" to (claim.updatedAt ?: claim.createdAt)
        )
        firestore.collection("users").document(uid)
            .collection("claimants").document(claim.claimantId)
            .collection("claims").document(claim.claimId)
            .set(data, SetOptions.merge())
            .await()
    }

    suspend fun fetchDocumentsFromCloud(): List<UserDocument> {
        val uid = getCurrentUserId()
        val snapshot = firestore.collection("users").document(uid)
            .collection("documents")
            .get()
            .await()

        return snapshot.documents.mapNotNull { doc ->
            try {
                UserDocument(
                    docId = doc.getString("docId") ?: doc.id,
                    userId = doc.getString("userId") ?: uid,
                    docType = doc.getString("docType") ?: "FORM_A_PDF",
                    title = doc.getString("title") ?: "FRA Document",
                    claimantId = doc.getString("claimantId"),
                    claimantName = doc.getString("claimantName"),
                    status = doc.getString("status") ?: "FINAL",
                    fileSize = doc.getString("fileSize"),
                    createdAt = doc.getString("createdAt") ?: "",
                    isSynced = true
                )
            } catch (e: Exception) {
                null
            }
        }
    }

    suspend fun saveDocumentToCloud(document: UserDocument) {
        val uid = getCurrentUserId()
        val data = hashMapOf(
            "docId" to document.docId,
            "userId" to uid,
            "docType" to document.docType,
            "title" to document.title,
            "claimantId" to (document.claimantId ?: ""),
            "claimantName" to (document.claimantName ?: ""),
            "status" to document.status,
            "fileSize" to (document.fileSize ?: "120 KB"),
            "createdAt" to document.createdAt
        )
        firestore.collection("users").document(uid)
            .collection("documents").document(document.docId)
            .set(data, SetOptions.merge())
            .await()
    }
}
