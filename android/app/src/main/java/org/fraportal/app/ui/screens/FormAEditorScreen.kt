package org.fraportal.app.ui.screens

import android.widget.Toast
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.google.firebase.auth.FirebaseAuth
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.fraportal.app.data.model.Claimant
import org.fraportal.app.data.model.FraClaim
import org.fraportal.app.data.repository.FraRepository
import org.fraportal.app.ui.theme.*
import java.text.SimpleDateFormat
import java.util.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun FormAEditorScreen(
    initialClaimant: Claimant? = null,
    initialClaim: FraClaim? = null,
    onNavigateBack: () -> Unit,
    onGeneratePdf: (Claimant, FraClaim) -> Unit
) {
    val context = LocalContext.current
    val coroutineScope = rememberCoroutineScope()
    val auth = FirebaseAuth.getInstance()
    val userId = auth.currentUser?.uid ?: ""
    val repository = remember { FraRepository.getInstance(context) }

    // Form State variables
    var claimantName by remember { mutableStateOf(initialClaimant?.name ?: "") }
    var fatherOrHusbandName by remember { mutableStateOf(initialClaimant?.fatherHusbandName ?: "") }
    var category by remember { mutableStateOf("ST") } // "ST" or "OTFD"
    var scheduledTribeName by remember { mutableStateOf("Gujjar / Bakarwal") }
    var otfdProofDetails by remember { mutableStateOf("") }
    var village by remember { mutableStateOf(initialClaimant?.village ?: "") }
    var panchayat by remember { mutableStateOf(initialClaimant?.panchayat ?: "") }
    var tehsil by remember { mutableStateOf(initialClaimant?.tehsil ?: "") }
    var district by remember { mutableStateOf(initialClaimant?.district ?: "") }
    var extentAcres by remember { mutableStateOf("") }
    var compartmentNo by remember { mutableStateOf("") }
    var boundaryNorth by remember { mutableStateOf("") }
    var boundarySouth by remember { mutableStateOf("") }
    var boundaryEast by remember { mutableStateOf("") }
    var boundaryWest by remember { mutableStateOf("") }
    var mobile by remember { mutableStateOf(initialClaimant?.mobile ?: "") }

    // Autosave Status: "SAVED", "SAVING", "OFFLINE"
    var saveStatus by remember { mutableStateOf("SAVED") }
    var lastSavedTime by remember { mutableStateOf("Just now") }

    val claimantId = remember {
        initialClaimant?.claimantId ?: "claimant-${System.currentTimeMillis()}-${(1000..9999).random()}"
    }
    val claimId = remember {
        initialClaim?.claimId ?: "FRA-JK-${Calendar.getInstance().get(Calendar.YEAR)}-IFR-${(100000..999999).random()}"
    }

    // Debounced Autosave effect
    LaunchedEffect(claimantName, fatherOrHusbandName, category, village, panchayat, tehsil, district, extentAcres, compartmentNo, boundaryNorth, boundarySouth, boundaryEast, boundaryWest, mobile) {
        if (claimantName.isNotBlank()) {
            saveStatus = "SAVING"
            delay(1000) // 1s debounce

            val now = SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Locale.US).format(Date())
            val updatedClaimant = Claimant(
                claimantId = claimantId,
                userId = userId,
                name = claimantName,
                fatherHusbandName = fatherOrHusbandName,
                village = village,
                panchayat = panchayat,
                tehsil = tehsil,
                district = district,
                mobile = mobile,
                status = "ACTIVE",
                createdAt = initialClaimant?.createdAt ?: now,
                updatedAt = now
            )

            val formDataJson = """
                {
                    "claimantName": "$claimantName",
                    "fatherOrHusbandName": "$fatherOrHusbandName",
                    "category": "$category",
                    "scheduledTribeName": "$scheduledTribeName",
                    "otfdProofDetails": "$otfdProofDetails",
                    "village": "$village",
                    "panchayat": "$panchayat",
                    "tehsil": "$tehsil",
                    "district": "$district",
                    "extentAcres": "$extentAcres",
                    "compartmentNo": "$compartmentNo",
                    "boundaryNorth": "$boundaryNorth",
                    "boundarySouth": "$boundarySouth",
                    "boundaryEast": "$boundaryEast",
                    "boundaryWest": "$boundaryWest"
                }
            """.trimIndent()

            val updatedClaim = FraClaim(
                claimId = claimId,
                claimantId = claimantId,
                userId = userId,
                formType = "FORM_A",
                status = "DRAFT",
                formData = formDataJson,
                createdAt = initialClaim?.createdAt ?: now,
                updatedAt = now
            )

            try {
                repository.saveClaimant(updatedClaimant, isOnline = true)
                repository.saveClaim(updatedClaim, isOnline = true)
                saveStatus = "SAVED"
                lastSavedTime = SimpleDateFormat("HH:mm:ss", Locale.US).format(Date())
            } catch (e: Exception) {
                saveStatus = "OFFLINE"
            }
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Column {
                        Text(
                            text = "Form A — Individual Rights (IFR)",
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color.White
                        )
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(
                                text = when (saveStatus) {
                                    "SAVING" -> "↻ Saving..."
                                    "OFFLINE" -> "⚠ Offline (Saved on device)"
                                    else -> "✓ Saved to Cloud ($lastSavedTime)"
                                },
                                fontSize = 11.sp,
                                color = when (saveStatus) {
                                    "SAVING" -> AccentAmber
                                    "OFFLINE" -> AccentAmber
                                    else -> AccentEmerald
                                }
                            )
                        }
                    }
                },
                navigationIcon = {
                    IconButton(onClick = onNavigateBack) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Back", tint = Color.White)
                    }
                },
                actions = {
                    Button(
                        onClick = {
                            if (claimantName.isBlank()) {
                                Toast.makeText(context, "Please enter Claimant Name", Toast.LENGTH_SHORT).show()
                                return@Button
                            }
                            val now = SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Locale.US).format(Date())
                            val currentClaimant = Claimant(
                                claimantId = claimantId,
                                userId = userId,
                                name = claimantName,
                                fatherHusbandName = fatherOrHusbandName,
                                village = village,
                                panchayat = panchayat,
                                tehsil = tehsil,
                                district = district,
                                mobile = mobile,
                                createdAt = now
                            )
                            val currentClaim = FraClaim(
                                claimId = claimId,
                                claimantId = claimantId,
                                userId = userId,
                                formType = "FORM_A",
                                status = "COMPLETED",
                                formData = "{}",
                                createdAt = now
                            )
                            onGeneratePdf(currentClaimant, currentClaim)
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = ForestGreenPrimary),
                        shape = RoundedCornerShape(8.dp)
                    ) {
                        Icon(Icons.Default.PictureAsPdf, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(modifier = Modifier.width(4.dp))
                        Text("PDF", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = DarkNavyBg)
            )
        },
        containerColor = DarkNavyBg
    ) { paddingValues ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // Statutory Heading
            item {
                Card(
                    colors = CardDefaults.cardColors(containerColor = DarkNavySurface),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text(
                            text = "FORM — A [See rule 6(1)]",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold,
                            color = AccentEmerald
                        )
                        Text(
                            text = "CLAIM FORM FOR RIGHTS TO FOREST LAND (INDIVIDUAL FOREST RIGHTS)",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = Color.White
                        )
                        Text(
                            text = "Prescribed format under Forest Rights Rules 2008 & 2012",
                            fontSize = 10.sp,
                            color = TextSecondary
                        )
                    }
                }
            }

            // Section 1: Claimant Particulars
            item {
                Text(
                    text = "1. CLAIMANT PARTICULARS",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = AccentEmerald
                )
            }

            item {
                OutlinedTextField(
                    value = claimantName,
                    onValueChange = { claimantName = it },
                    label = { Text("1. Name of the Claimant(s) *") },
                    placeholder = { Text("e.g., Ghulam Mohammad") },
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp),
                    colors = outlinedFieldColors()
                )
            }

            item {
                OutlinedTextField(
                    value = fatherOrHusbandName,
                    onValueChange = { fatherOrHusbandName = it },
                    label = { Text("2. Name of Father / Husband") },
                    placeholder = { Text("e.g., Abdul Rashid") },
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp),
                    colors = outlinedFieldColors()
                )
            }

            // Category Selector
            item {
                Text("3. Category (Scheduled Tribe / OTFD) *", fontSize = 12.sp, color = TextSecondary)
                Spacer(modifier = Modifier.height(6.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    FilterChip(
                        selected = category == "ST",
                        onClick = { category = "ST" },
                        label = { Text("Scheduled Tribe (ST)", fontWeight = FontWeight.Bold) },
                        modifier = Modifier.weight(1f),
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = ForestGreenPrimary,
                            selectedLabelColor = Color.White
                        )
                    )
                    FilterChip(
                        selected = category == "OTFD",
                        onClick = { category = "OTFD" },
                        label = { Text("OTFD (75 Yrs Proof)", fontWeight = FontWeight.Bold) },
                        modifier = Modifier.weight(1f),
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = ForestGreenPrimary,
                            selectedLabelColor = Color.White
                        )
                    )
                }
            }

            // Section 2: Address & Location
            item {
                Text(
                    text = "2. ADDRESS & JURISDICTION",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = AccentEmerald
                )
            }

            item {
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    OutlinedTextField(
                        value = village,
                        onValueChange = { village = it },
                        label = { Text("Village / Drok") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(12.dp),
                        colors = outlinedFieldColors()
                    )
                    OutlinedTextField(
                        value = panchayat,
                        onValueChange = { panchayat = it },
                        label = { Text("Gram Panchayat") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(12.dp),
                        colors = outlinedFieldColors()
                    )
                }
            }

            item {
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    OutlinedTextField(
                        value = tehsil,
                        onValueChange = { tehsil = it },
                        label = { Text("Tehsil") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(12.dp),
                        colors = outlinedFieldColors()
                    )
                    OutlinedTextField(
                        value = district,
                        onValueChange = { district = it },
                        label = { Text("District") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(12.dp),
                        colors = outlinedFieldColors()
                    )
                }
            }

            // Section 3: Forest Land Particulars
            item {
                Text(
                    text = "3. FOREST LAND & BOUNDARIES",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = AccentEmerald
                )
            }

            item {
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    OutlinedTextField(
                        value = extentAcres,
                        onValueChange = { extentAcres = it },
                        label = { Text("Extent (Acres/Kanals)") },
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(12.dp),
                        colors = outlinedFieldColors()
                    )
                    OutlinedTextField(
                        value = compartmentNo,
                        onValueChange = { compartmentNo = it },
                        label = { Text("Compartment No / Co.") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(12.dp),
                        colors = outlinedFieldColors()
                    )
                }
            }

            item {
                Text("Boundaries of Forest Land Under Occupation", fontSize = 11.sp, color = TextSecondary)
                Spacer(modifier = Modifier.height(6.dp))
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        value = boundaryNorth,
                        onValueChange = { boundaryNorth = it },
                        label = { Text("North (उत्तर / شُمال)") },
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(10.dp),
                        colors = outlinedFieldColors()
                    )
                    OutlinedTextField(
                        value = boundarySouth,
                        onValueChange = { boundarySouth = it },
                        label = { Text("South (दक्षिण / جُنوب)") },
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(10.dp),
                        colors = outlinedFieldColors()
                    )
                    OutlinedTextField(
                        value = boundaryEast,
                        onValueChange = { boundaryEast = it },
                        label = { Text("East (पूर्व / مَشرِق)") },
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(10.dp),
                        colors = outlinedFieldColors()
                    )
                    OutlinedTextField(
                        value = boundaryWest,
                        onValueChange = { boundaryWest = it },
                        label = { Text("West (पश्चिम / مَغرِب)") },
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(10.dp),
                        colors = outlinedFieldColors()
                    )
                }
            }

            item {
                Spacer(modifier = Modifier.height(30.dp))
            }
        }
    }
}

@Composable
fun outlinedFieldColors() = OutlinedTextFieldDefaults.colors(
    focusedContainerColor = DarkNavySurface,
    unfocusedContainerColor = DarkNavySurface,
    focusedBorderColor = ForestGreenPrimary,
    unfocusedBorderColor = BorderSlate,
    focusedTextColor = Color.White,
    unfocusedTextColor = Color.White,
    focusedLabelColor = AccentEmerald,
    unfocusedLabelColor = TextSecondary
)
