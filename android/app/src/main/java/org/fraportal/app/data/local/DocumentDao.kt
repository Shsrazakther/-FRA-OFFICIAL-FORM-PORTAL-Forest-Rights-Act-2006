package org.fraportal.app.data.local

import androidx.room.*
import kotlinx.coroutines.flow.Flow
import org.fraportal.app.data.model.UserDocument

@Dao
interface DocumentDao {
    @Query("SELECT * FROM documents WHERE userId = :userId ORDER BY createdAt DESC")
    fun getDocumentsByUserFlow(userId: String): Flow<List<UserDocument>>

    @Query("SELECT * FROM documents WHERE userId = :userId ORDER BY createdAt DESC")
    suspend fun getDocumentsByUser(userId: String): List<UserDocument>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertDocument(doc: UserDocument)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertAll(docs: List<UserDocument>)

    @Delete
    suspend fun deleteDocument(doc: UserDocument)

    @Query("SELECT COUNT(*) FROM documents WHERE userId = :userId")
    suspend fun getDocumentCount(userId: String): Int
}
