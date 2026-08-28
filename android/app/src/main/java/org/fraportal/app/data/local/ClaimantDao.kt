package org.fraportal.app.data.local

import androidx.room.*
import kotlinx.coroutines.flow.Flow
import org.fraportal.app.data.model.Claimant

@Dao
interface ClaimantDao {
    @Query("SELECT * FROM claimants WHERE userId = :userId ORDER BY createdAt DESC")
    fun getClaimantsByUserFlow(userId: String): Flow<List<Claimant>>

    @Query("SELECT * FROM claimants WHERE userId = :userId ORDER BY createdAt DESC")
    suspend fun getClaimantsByUser(userId: String): List<Claimant>

    @Query("SELECT * FROM claimants WHERE claimantId = :claimantId LIMIT 1")
    suspend fun getClaimantById(claimantId: String): Claimant?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertClaimant(claimant: Claimant)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertAll(claimants: List<Claimant>)

    @Delete
    suspend fun deleteClaimant(claimant: Claimant)

    @Query("DELETE FROM claimants WHERE claimantId = :claimantId")
    suspend fun deleteById(claimantId: String)

    @Query("SELECT COUNT(*) FROM claimants WHERE userId = :userId")
    suspend fun getCountByUser(userId: String): Int
}
