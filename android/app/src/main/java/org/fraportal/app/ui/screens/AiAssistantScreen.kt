package org.fraportal.app.ui.screens

import androidx.compose.foundation.background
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.fraportal.app.ui.theme.*

data class ChatMessage(
    val id: String,
    val sender: String, // "USER" or "AI"
    val text: String,
    val timestamp: Long = System.currentTimeMillis()
)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AiAssistantScreen(
    onNavigateBack: () -> Unit
) {
    val coroutineScope = rememberCoroutineScope()
    var inputText by remember { mutableStateOf("") }
    var isThinking by remember { mutableStateOf(false) }

    val messages = remember {
        mutableStateListOf(
            ChatMessage(
                id = "1",
                sender = "AI",
                text = "Welcome to the FRA Legal & Form Assistant. I can help you with Forest Rights Act 2006 statutory requirements, Form A/B/C documentation, 75-year OTFD criteria, Gram Sabha resolutions, and SDLC/DLC appeal processes in English, Hindi, Urdu, and Roman Urdu. How may I assist you?"
            )
        )
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(Icons.Default.Psychology, contentDescription = null, tint = AccentEmerald)
                        Spacer(modifier = Modifier.width(8.dp))
                        Column {
                            Text("FRA AI Legal Assistant", fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Color.White)
                            Text("Statutory FRA 2006 Guidance", fontSize = 11.sp, color = AccentEmerald)
                        }
                    }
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
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .padding(horizontal = 16.dp)
        ) {
            LazyColumn(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                item {
                    Spacer(modifier = Modifier.height(8.dp))
                }
                items(messages) { msg ->
                    val isAi = msg.sender == "AI"
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = if (isAi) Arrangement.Start else Arrangement.End
                    ) {
                        Card(
                            shape = RoundedCornerShape(
                                topStart = 16.dp,
                                topEnd = 16.dp,
                                bottomStart = if (isAi) 2.dp else 16.dp,
                                bottomEnd = if (isAi) 16.dp else 2.dp
                            ),
                            colors = CardDefaults.cardColors(
                                containerColor = if (isAi) DarkNavySurface else ForestGreenPrimary
                            ),
                            modifier = Modifier.widthIn(max = 300.dp)
                        ) {
                            Column(modifier = Modifier.padding(14.dp)) {
                                Text(
                                    text = if (isAi) "FRA Assistant" else "You",
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = if (isAi) AccentEmerald else Color.White.copy(alpha = 0.8f)
                                )
                                Spacer(modifier = Modifier.height(4.dp))
                                Text(
                                    text = msg.text,
                                    fontSize = 13.sp,
                                    color = Color.White,
                                    lineHeight = 18.sp
                                )
                            }
                        }
                    }
                }

                if (isThinking) {
                    item {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            modifier = Modifier.padding(8.dp)
                        ) {
                            CircularProgressIndicator(
                                modifier = Modifier.size(16.dp),
                                color = AccentEmerald,
                                strokeWidth = 2.dp
                            )
                            Spacer(modifier = Modifier.width(8.dp))
                            Text("Analyzing FRA legal rules...", fontSize = 12.sp, color = TextSecondary)
                        }
                    }
                }
            }

            // Input Bar
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                OutlinedTextField(
                    value = inputText,
                    onValueChange = { inputText = it },
                    placeholder = { Text("Ask legal query (e.g. Form A evidence...)", fontSize = 12.sp, color = TextSecondary) },
                    modifier = Modifier.weight(1f),
                    shape = RoundedCornerShape(24.dp),
                    singleLine = true,
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedContainerColor = DarkNavySurface,
                        unfocusedContainerColor = DarkNavySurface,
                        focusedBorderColor = ForestGreenPrimary,
                        unfocusedBorderColor = BorderSlate,
                        focusedTextColor = Color.White,
                        unfocusedTextColor = Color.White
                    )
                )

                Spacer(modifier = Modifier.width(8.dp))

                IconButton(
                    onClick = {
                        val query = inputText.trim()
                        if (query.isNotBlank()) {
                            messages.add(ChatMessage(id = System.currentTimeMillis().toString(), sender = "USER", text = query))
                            inputText = ""
                            isThinking = true

                            coroutineScope.launch {
                                delay(1200)
                                isThinking = false
                                val responseText = when {
                                    query.contains("evidence", ignoreCase = true) || query.contains("proof", ignoreCase = true) ->
                                        "Under Rule 13 of the Forest Rights Rules 2008, at least TWO forms of evidence are required for Form A (IFR). Valid evidence includes: (1) Government records, voter lists, census, or ration cards; (2) Physical structures, houses, or wells on the land; (3) Statement of village elders; (4) Traditional structures or graves; (5) Past forest offence records."
                                    query.contains("otfd", ignoreCase = true) || query.contains("75", ignoreCase = true) ->
                                        "For Other Traditional Forest Dwellers (OTFD) under Section 2(o), the claimant must prove continuous residence and forest land dependency for at least 3 generations (75 years prior to 13th Dec 2005)."
                                    query.contains("capping", ignoreCase = true) || query.contains("extent", ignoreCase = true) || query.contains("acre", ignoreCase = true) ->
                                        "Under Section 4(6) of FRA 2006, the maximum forest land that can be recognized for an individual or family under Form A is capped at 4.00 Hectares (approx 9.88 Acres) of actual occupied land."
                                    else ->
                                        "Forest Rights Act 2006 recognizes the pre-existing rights of Forest Dwelling Scheduled Tribes (FDST) and Other Traditional Forest Dwellers (OTFD). Form A covers Individual Forest Rights (IFR), Form B covers Community Rights (CR), and Form C covers Community Forest Resource (CFR) rights. All claims must be submitted to the Gram Sabha FRC."
                                }
                                messages.add(ChatMessage(id = System.currentTimeMillis().toString(), sender = "AI", text = responseText))
                            }
                        }
                    },
                    colors = IconButtonDefaults.iconButtonColors(containerColor = ForestGreenPrimary),
                    modifier = Modifier.size(48.dp)
                ) {
                    Icon(Icons.Default.Send, contentDescription = "Send", tint = Color.White)
                }
            }
        }
    }
}
