package org.fraportal.app.data.model

import androidx.room.Entity
import androidx.room.PrimaryKey
import com.google.gson.annotations.SerializedName

/**
 * Statutory Claimant Entity - Synchronized between Room (Offline SQLite) & Firestore
 */
@Entity(tableName = "claimants")
data class Claimant(
    @PrimaryKey
    @SerializedName("claimantId")
    val claimantId: String,
    @SerializedName("userId")
    val userId: String,
    @SerializedName("name")
    val name: String,
    @SerializedName("fatherHusbandName")
    val fatherHusbandName: String? = null,
    @SerializedName("village")
    val village: String? = null,
    @SerializedName("panchayat")
    val panchayat: String? = null,
    @SerializedName("tehsil")
    val tehsil: String? = null,
    @SerializedName("district")
    val district: String? = null,
    @SerializedName("state")
    val state: String? = "Jammu & Kashmir",
    @SerializedName("mobile")
    val mobile: String? = null,
    @SerializedName("status")
    val status: String = "ACTIVE",
    @SerializedName("createdAt")
    val createdAt: String,
    @SerializedName("updatedAt")
    val updatedAt: String? = null,
    val isSynced: Boolean = true
)

/**
 * Statutory FRA Claim Form Entity (Form A - IFR, Form B - CR, Form C - CFR)
 */
@Entity(tableName = "claims")
data class FraClaim(
    @PrimaryKey
    @SerializedName("claimId")
    val claimId: String,
    @SerializedName("claimantId")
    val claimantId: String,
    @SerializedName("userId")
    val userId: String,
    @SerializedName("formType")
    val formType: String, // "FORM_A", "FORM_B", "FORM_C"
    @SerializedName("status")
    val status: String = "DRAFT", // "DRAFT", "SUBMITTED", "VERIFIED", "APPROVED"
    @SerializedName("formData")
    val formData: String, // JSON payload representing statutory fields
    @SerializedName("createdAt")
    val createdAt: String,
    @SerializedName("updatedAt")
    val updatedAt: String? = null,
    val isSynced: Boolean = true
)

/**
 * Official Document / Generated PDF / Evidence Record
 */
@Entity(tableName = "documents")
data class UserDocument(
    @PrimaryKey
    @SerializedName("docId")
    val docId: String,
    @SerializedName("userId")
    val userId: String,
    @SerializedName("docType")
    val docType: String, // "FORM_A_PDF", "FORM_B_PDF", "FORM_C_PDF", "FRC_NOTICE", "EVIDENCE_PHOTO"
    @SerializedName("title")
    val title: String,
    @SerializedName("claimantId")
    val claimantId: String? = null,
    @SerializedName("claimantName")
    val claimantName: String? = null,
    @SerializedName("status")
    val status: String = "FINAL",
    @SerializedName("localUri")
    val localUri: String? = null,
    @SerializedName("remoteUrl")
    val remoteUrl: String? = null,
    @SerializedName("fileSize")
    val fileSize: String? = null,
    @SerializedName("createdAt")
    val createdAt: String,
    val isSynced: Boolean = true
)

/**
 * Sync Queue for offline mutations
 */
@Entity(tableName = "sync_queue")
data class SyncQueueItem(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0,
    val collectionPath: String,
    val documentId: String,
    val action: String, // "UPSERT", "DELETE"
    val payloadJson: String,
    val timestamp: Long = System.currentTimeMillis()
)

/**
 * User Profile
 */
data class UserProfile(
    val userId: String,
    val email: String,
    val displayName: String,
    val photoURL: String? = null,
    val role: String = "claimant",
    val status: String = "ACTIVE"
)
