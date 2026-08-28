package org.fraportal.app.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import org.fraportal.app.data.model.Claimant
import org.fraportal.app.data.model.FraClaim
import org.fraportal.app.data.model.SyncQueueItem
import org.fraportal.app.data.model.UserDocument

@Database(
    entities = [
        Claimant::class,
        FraClaim::class,
        UserDocument::class,
        SyncQueueItem::class
    ],
    version = 1,
    exportSchema = false
)
abstract class FraDatabase : RoomDatabase() {
    abstract fun claimantDao(): ClaimantDao
    abstract fun claimDao(): ClaimDao
    abstract fun documentDao(): DocumentDao
    abstract fun syncQueueDao(): SyncQueueDao

    companion object {
        @Volatile
        private var INSTANCE: FraDatabase? = null

        fun getInstance(context: Context): FraDatabase {
            return INSTANCE ?: synchronized(this) {
                val instance = Room.databaseBuilder(
                    context.applicationContext,
                    FraDatabase::class.java,
                    "fra_portal_database.db"
                )
                .fallbackToDestructiveMigration()
                .build()
                INSTANCE = instance
                instance
            }
        }
    }
}
