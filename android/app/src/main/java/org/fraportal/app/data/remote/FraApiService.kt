package org.fraportal.app.data.remote

import retrofit2.Response
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.POST

data class AiChatRequest(
    val userQuery: String,
    val language: String = "hi"
)

data class AiChatResponse(
    val success: Boolean,
    val reply: String
)

data class GenerateClaimIdRequest(
    val state: String = "JK",
    val year: Int = 2026,
    val formType: String = "FORM_A"
)

data class GenerateClaimIdResponse(
    val success: Boolean,
    val claimId: String,
    val generatedAt: String
)

data class SyncStatusResponse(
    val status: String,
    val serverTime: String,
    val cloudDatabase: String
)

interface FraApiService {
    @POST("/api/ai/chat")
    suspend fun sendAiChat(@Body request: AiChatRequest): Response<AiChatResponse>

    @POST("/api/claims/generate-id")
    suspend fun generateClaimId(@Body request: GenerateClaimIdRequest): Response<GenerateClaimIdResponse>

    @GET("/api/sync/status")
    suspend fun getSyncStatus(): Response<SyncStatusResponse>
}
