package org.fraportal.app.ui.screens

import android.content.Intent
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.fraportal.app.ui.theme.*

data class FrcNoticeTemplate(
    val id: String,
    val title: String,
    val description: String,
    val statutoryRule: String,
    val targetRecipient: String
)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun FrcLettersScreen(
    onNavigateBack: () -> Unit
) {
    val context = LocalContext.current
    val notices = remember {
        listOf(
            FrcNoticeTemplate(
                id = "notice_meeting",
                title = "Notice of Gram Sabha FRC Meeting",
                description = "Statutory notice convening the Forest Rights Committee meeting for claim review.",
                statutoryRule = "Rule 4(1)(e) - Forest Rights Rules",
                targetRecipient = "Gram Sabha & All Villagers"
            ),
            FrcNoticeTemplate(
                id = "notice_forest",
                title = "Verification Notice to Forest Department",
                description = "Official intimation to Range Officer / DFO for joint physical verification of boundaries.",
                statutoryRule = "Rule 12(1) & Section 6(1)",
                targetRecipient = "Range Officer / Divisional Forest Officer"
            ),
            FrcNoticeTemplate(
                id = "notice_revenue",
                title = "Verification Notice to Revenue Department",
                description = "Official notice to Tehsildar / Naib Tehsildar for joint inspection and land record verification.",
                statutoryRule = "Rule 12(1) & Section 6(1)",
                targetRecipient = "Tehsildar / Patwari"
            ),
            FrcNoticeTemplate(
                id = "notice_resolution",
                title = "FRC Recommendation Resolution",
                description = "Standard statutory resolution passed by FRC for onward submission to SDLC.",
                statutoryRule = "Section 6(1) & Rule 12(3)",
                targetRecipient = "Sub-Divisional Level Committee (SDLC)"
            )
        )
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        text = "FRC Official Notice Drafter",
                        fontSize = 17.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                },
                navigationIcon = {
                    IconButton(onClick = onNavigateBack) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Back", tint = Color.White)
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
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item {
                Card(
                    colors = CardDefaults.cardColors(containerColor = DarkNavySurface),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(14.dp)) {
                        Text(
                            text = "Forest Rights Committee (FRC) Official Letters",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold,
                            color = AccentEmerald
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "Standard legal letters & notices formatted according to Forest Rights Act, 2006 Rules with multi-language export.",
                            fontSize = 12.sp,
                            color = TextSecondary
                        )
                    }
                }
            }

            items(notices) { notice ->
                Card(
                    shape = RoundedCornerShape(14.dp),
                    colors = CardDefaults.cardColors(containerColor = DarkNavySurface),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.Top
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(
                                    text = notice.title,
                                    fontSize = 15.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = Color.White
                                )
                                Text(
                                    text = notice.statutoryRule,
                                    fontSize = 11.sp,
                                    color = AccentEmerald,
                                    fontWeight = FontWeight.Medium
                                )
                            }
                            Icon(
                                imageVector = Icons.Default.Mail,
                                contentDescription = null,
                                tint = AccentEmerald,
                                modifier = Modifier.size(22.dp)
                            )
                        }

                        Spacer(modifier = Modifier.height(8.dp))

                        Text(
                            text = notice.description,
                            fontSize = 12.sp,
                            color = TextSecondary
                        )

                        Spacer(modifier = Modifier.height(10.dp))

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "To: ${notice.targetRecipient}",
                                fontSize = 11.sp,
                                color = Color.White,
                                fontWeight = FontWeight.SemiBold
                            )

                            Button(
                                onClick = {
                                    val sendIntent = Intent().apply {
                                        action = Intent.ACTION_SEND
                                        putExtra(Intent.EXTRA_TEXT, "Official FRC Letter Draft: ${notice.title} under ${notice.statutoryRule}")
                                        type = "text/plain"
                                    }
                                    context.startActivity(Intent.createChooser(sendIntent, "Export FRC Notice"))
                                },
                                colors = ButtonDefaults.buttonColors(containerColor = ForestGreenPrimary),
                                shape = RoundedCornerShape(8.dp)
                            ) {
                                Text("Draft & Share", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            }
        }
    }
}
