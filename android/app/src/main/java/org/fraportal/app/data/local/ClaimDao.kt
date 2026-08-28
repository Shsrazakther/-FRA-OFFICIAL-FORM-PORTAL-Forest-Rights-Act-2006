package org.fraportal.app.data.local

import androidx.room.*
import kotlinx.coroutines.flow.Flow
import org.fraportal.app.data.model.FraClaim

@Dao
interface ClaimDao {
    @Query("SELECT * FROM claims WHERE userId = :userId ORDER BY updatedAt DESC, createdAt DESC")
    fun getClaimsByUserFlow(userId: String): Flow<List<FraClaim>>

    @Query("SELECT * FROM claims WHERE claimantId = :claimantId ORDER BY createdAt DESC")
    suspend fun getClaimsByClaimant(claimantId: String): List<FraClaim>

    @Query("SELECT * FROM claims WHERE claimId = :claimId LIMIT 1")
    suspend fun getClaimById(claimId: String): FraClaim?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertClaim(claim: FraClaim)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertAll(claims: List<FraClaim>)

    @Delete
    suspend fun deleteClaim(claim: FraClaim)

    @Query("DELETE FROM claims WHERE claimId = :claimId")
    suspend fun deleteById(claimId: String)

    @Query("SELECT COUNT(*) FROM claims WHERE userId = :userId AND status = 'DRAFT'")
    suspend fun getDraftCount(userId: String): Int

    @Query("SELECT COUNT(*) FROM claims WHERE userId = :userId AND status != 'DRAFT'")
    suspend fun getCompletedCount(userId: String): Int
}
