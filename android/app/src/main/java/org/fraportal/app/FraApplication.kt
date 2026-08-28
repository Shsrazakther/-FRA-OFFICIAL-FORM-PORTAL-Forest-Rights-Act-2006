package org.fraportal.app

import android.app.Application
import androidx.work.Constraints
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.NetworkType
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import com.google.firebase.FirebaseApp
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.FirebaseFirestoreSettings
import org.fraportal.app.data.local.FraDatabase
import org.fraportal.app.sync.FraSyncWorker
import java.util.concurrent.TimeUnit

class FraApplication : Application() {

    override fun onCreate() {
        super.onCreate()

        // 1. Initialize Firebase SDK
        FirebaseApp.initializeApp(this)

        // 2. Enable Firestore Offline Persistence
        val settings = FirebaseFirestoreSettings.Builder()
            .setPersistenceEnabled(true)
            .build()
        FirebaseFirestore.getInstance().firestoreSettings = settings

        // 3. Initialize Local Room Database
        FraDatabase.getInstance(this)

        // 4. Schedule periodic background cloud synchronization worker (every 15 minutes when connected)
        val syncConstraints = Constraints.Builder()
            .setRequiredNetworkType(NetworkType.CONNECTED)
            .build()

        val periodicSyncWork = PeriodicWorkRequestBuilder<FraSyncWorker>(15, TimeUnit.MINUTES)
            .setConstraints(syncConstraints)
            .build()

        WorkManager.getInstance(this).enqueueUniquePeriodicWork(
            "FraCloudSyncWorker",
            ExistingPeriodicWorkPolicy.KEEP,
            periodicSyncWork
        )
    }
}
