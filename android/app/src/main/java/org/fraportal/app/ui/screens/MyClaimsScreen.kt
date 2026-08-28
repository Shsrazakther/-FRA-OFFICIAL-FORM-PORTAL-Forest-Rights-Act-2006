package org.fraportal.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.google.firebase.auth.FirebaseAuth
import org.fraportal.app.data.model.Claimant
import org.fraportal.app.data.model.FraClaim
import org.fraportal.app.data.repository.FraRepository
import org.fraportal.app.ui.theme.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun MyClaimsScreen(
    onNavigateBack: () -> Unit,
    onNavigateToNewClaim: () -> Unit,
    onEditClaim: (Claimant, FraClaim?) -> Unit,
    onViewPdf: (Claimant, FraClaim) -> Unit
) {
    val context = LocalContext.current
    val auth = FirebaseAuth.getInstance()
    val userId = auth.currentUser?.uid ?: ""
    val repository = remember { FraRepository.getInstance(context) }

    val claimants by repository.getClaimantsFlow(userId).collectAsState(initial = emptyList())
    val claims by repository.getClaimsFlow(userId).collectAsState(initial = emptyList())

    var searchQuery by remember { mutableStateOf("") }
    var selectedFilter by remember { mutableStateOf("ALL") } // ALL, FORM_A, FORM_B, FORM_C, DRAFT

    val filteredClaimants = remember(claimants, claims, searchQuery, selectedFilter) {
        claimants.filter { claimant ->
            val matchesSearch = searchQuery.isBlank() ||
                    claimant.name.contains(searchQuery, ignoreCase = true) ||
                    (claimant.village?.contains(searchQuery, ignoreCase = true) == true) ||
                    (claimant.tehsil?.contains(searchQuery, ignoreCase = true) == true) ||
                    (claimant.district?.contains(searchQuery, ignoreCase = true) == true) ||
                    claimant.claimantId.contains(searchQuery, ignoreCase = true)

            val claimantClaims = claims.filter { it.claimantId == claimant.claimantId }

            val matchesFilter = when (selectedFilter) {
                "FORM_A" -> claimantClaims.any { it.formType == "FORM_A" } || claimantClaims.isEmpty()
                "FORM_B" -> claimantClaims.any { it.formType == "FORM_B" }
                "FORM_C" -> claimantClaims.any { it.formType == "FORM_C" }
                "DRAFT" -> claimantClaims.any { it.status == "DRAFT" }
                else -> true
            }

            matchesSearch && matchesFilter
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        text = "My Claims & Beneficiaries",
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                },
                navigationIcon = {
                    IconButton(onClick = onNavigateBack) {
                        Icon(
                            imageVector = Icons.Default.ArrowBack,
                            contentDescription = "Back",
                            tint = Color.White
                        )
                    }
                },
                actions = {
                    IconButton(onClick = onNavigateToNewClaim) {
                        Icon(
                            imageVector = Icons.Default.Add,
                            contentDescription = "Add Claimant",
                            tint = AccentEmerald
                        )
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = DarkNavyBg)
            )
        },
        containerColor = DarkNavyBg
    ) { paddingValues ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .padding(horizontal = 16.dp)
        ) {
            // Search Bar
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                placeholder = { Text("Search by name, claim ID, village, tehsil...", color = TextSecondary, fontSize = 13.sp) },
                leadingIcon = { Icon(Icons.Default.Search, contentDescription = null, tint = TextSecondary) },
                trailingIcon = {
                    if (searchQuery.isNotEmpty()) {
                        IconButton(onClick = { searchQuery = "" }) {
                            Icon(Icons.Default.Close, contentDescription = "Clear", tint = TextSecondary)
                        }
                    }
                },
                singleLine = true,
                shape = RoundedCornerShape(12.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedContainerColor = DarkNavySurface,
                    unfocusedContainerColor = DarkNavySurface,
                    focusedBorderColor = ForestGreenPrimary,
                    unfocusedBorderColor = BorderSlate,
                    focusedTextColor = Color.White,
                    unfocusedTextColor = Color.White
                ),
                modifier = Modifier.fillMaxWidth()
            )

            Spacer(modifier = Modifier.height(12.dp))

            // Filter Chips
            LazyRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                val filters = listOf(
                    "ALL" to "All Claims",
                    "FORM_A" to "Form A (IFR)",
                    "FORM_B" to "Form B (CR)",
                    "FORM_C" to "Form C (CFR)",
                    "DRAFT" to "Drafts"
                )
                items(filters) { (key, label) ->
                    val isSelected = selectedFilter == key
                    FilterChip(
                        selected = isSelected,
                        onClick = { selectedFilter = key },
                        label = { Text(label, fontSize = 12.sp) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = ForestGreenPrimary,
                            selectedLabelColor = Color.White,
                            containerColor = DarkNavySurface,
                            labelColor = TextSecondary
                        ),
                        border = FilterChipDefaults.filterChipBorder(
                            enabled = true,
                            selected = isSelected,
                            borderColor = if (isSelected) ForestGreenPrimary else BorderSlate
                        )
                    )
                }
            }

            Spacer(modifier = Modifier.height(16.dp))

            // Claim List
            if (filteredClaimants.isEmpty()) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(24.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Icon(
                            imageVector = Icons.Default.SearchOff,
                            contentDescription = null,
                            tint = TextSecondary,
                            modifier = Modifier.size(48.dp)
                        )
                        Spacer(modifier = Modifier.height(12.dp))
                        Text(
                            text = "No matching claims found",
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color.White
                        )
                        Text(
                            text = "Try adjusting your search query or create a new claim.",
                            fontSize = 12.sp,
                            color = TextSecondary
                        )
                    }
                }
            } else {
                LazyColumn(
                    verticalArrangement = Arrangement.spacedBy(12.dp),
                    modifier = Modifier.fillMaxSize()
                ) {
                    items(filteredClaimants) { claimant ->
                        val claimantClaims = claims.filter { it.claimantId == claimant.claimantId }
                        val primaryClaim = claimantClaims.firstOrNull()

                        ClaimantRecordCard(
                            claimant = claimant,
                            claim = primaryClaim,
                            onEdit = { onEditClaim(claimant, primaryClaim) },
                            onPdf = { if (primaryClaim != null) onViewPdf(claimant, primaryClaim) }
                        )
                    }
                    item {
                        Spacer(modifier = Modifier.height(24.dp))
                    }
                }
            }
        }
    }
}

@Composable
fun ClaimantRecordCard(
    claimant: Claimant,
    claim: FraClaim?,
    onEdit: () -> Unit,
    onPdf: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = DarkNavySurface),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text(
                        text = claimant.name,
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                    Text(
                        text = "Claim ID: ${claim?.claimId ?: claimant.claimantId}",
                        fontSize = 11.sp,
                        color = AccentEmerald,
                        fontWeight = FontWeight.Medium
                    )
                }

                // Form Type Tag
                Surface(
                    shape = RoundedCornerShape(8.dp),
                    color = when (claim?.formType) {
                        "FORM_B" -> Color(0xFF1E3A8A)
                        "FORM_C" -> Color(0xFF581C87)
                        else -> Color(0xFF064E3B)
                    }
                ) {
                    Text(
                        text = when (claim?.formType) {
                            "FORM_B" -> "Form B (CR)"
                            "FORM_C" -> "Form C (CFR)"
                            else -> "Form A (IFR)"
                        },
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White,
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                    )
                }
            }

            Spacer(modifier = Modifier.height(10.dp))

            // Location details
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(16.dp)
            ) {
                Column {
                    Text("Village / GP", fontSize = 10.sp, color = TextSecondary)
                    Text(
                        text = "${claimant.village ?: "N/A"}, ${claimant.panchayat ?: "N/A"}",
                        fontSize = 12.sp,
                        color = Color.White,
                        fontWeight = FontWeight.Medium
                    )
                }
                Column {
                    Text("Tehsil / District", fontSize = 10.sp, color = TextSecondary)
                    Text(
                        text = "${claimant.tehsil ?: "N/A"}, ${claimant.district ?: "N/A"}",
                        fontSize = 12.sp,
                        color = Color.White,
                        fontWeight = FontWeight.Medium
                    )
                }
            }

            Spacer(modifier = Modifier.height(14.dp))

            // Action Buttons
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                OutlinedButton(
                    onClick = onEdit,
                    shape = RoundedCornerShape(10.dp),
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = Color.White),
                    modifier = Modifier.weight(1f)
                ) {
                    Icon(Icons.Default.Edit, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("Edit Form", fontSize = 12.sp)
                }

                Button(
                    onClick = onPdf,
                    shape = RoundedCornerShape(10.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = ForestGreenPrimary),
                    modifier = Modifier.weight(1f)
                ) {
                    Icon(Icons.Default.PictureAsPdf, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("Official PDF", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}
