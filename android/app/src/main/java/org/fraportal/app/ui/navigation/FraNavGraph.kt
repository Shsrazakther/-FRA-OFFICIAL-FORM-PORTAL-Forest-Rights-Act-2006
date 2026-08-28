package org.fraportal.app.ui.navigation

import androidx.compose.runtime.*
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import org.fraportal.app.data.model.Claimant
import org.fraportal.app.data.model.FraClaim
import org.fraportal.app.ui.screens.*

sealed class Screen(val route: String) {
    object Splash : Screen("splash")
    object Login : Screen("login")
    object Dashboard : Screen("dashboard")
    object MyClaims : Screen("my_claims")
    object FormAEditor : Screen("form_a_editor")
    object Documents : Screen("documents")
    object FrcLetters : Screen("frc_letters")
    object AiAssistant : Screen("ai_assistant")
    object Profile : Screen("profile")
}

@Composable
fun FraNavGraph(
    navController: NavHostController = rememberNavController()
) {
    var activeClaimant by remember { mutableStateOf<Claimant?>(null) }
    var activeClaim by remember { mutableStateOf<FraClaim?>(null) }

    NavHost(
        navController = navController,
        startDestination = Screen.Splash.route
    ) {
        composable(Screen.Splash.route) {
            SplashScreen(
                onNavigateToDashboard = {
                    navController.navigate(Screen.Dashboard.route) {
                        popUpTo(Screen.Splash.route) { inclusive = true }
                    }
                },
                onNavigateToLogin = {
                    navController.navigate(Screen.Login.route) {
                        popUpTo(Screen.Splash.route) { inclusive = true }
                    }
                }
            )
        }

        composable(Screen.Login.route) {
            LoginScreen(
                onLoginSuccess = {
                    navController.navigate(Screen.Dashboard.route) {
                        popUpTo(Screen.Login.route) { inclusive = true }
                    }
                }
            )
        }

        composable(Screen.Dashboard.route) {
            DashboardScreen(
                onNavigateToNewClaim = {
                    activeClaimant = null
                    activeClaim = null
                    navController.navigate(Screen.FormAEditor.route)
                },
                onNavigateToMyClaims = { navController.navigate(Screen.MyClaims.route) },
                onNavigateToDocuments = { navController.navigate(Screen.Documents.route) },
                onNavigateToFrcLetters = { navController.navigate(Screen.FrcLetters.route) },
                onNavigateToAiAssistant = { navController.navigate(Screen.AiAssistant.route) },
                onNavigateToProfile = { navController.navigate(Screen.Profile.route) },
                onNavigateToSettings = { navController.navigate(Screen.Profile.route) },
                onClaimantSelected = { claimant ->
                    activeClaimant = claimant
                    activeClaim = null
                    navController.navigate(Screen.FormAEditor.route)
                }
            )
        }

        composable(Screen.MyClaims.route) {
            MyClaimsScreen(
                onNavigateBack = { navController.popBackStack() },
                onNavigateToNewClaim = {
                    activeClaimant = null
                    activeClaim = null
                    navController.navigate(Screen.FormAEditor.route)
                },
                onEditClaim = { claimant, claim ->
                    activeClaimant = claimant
                    activeClaim = claim
                    navController.navigate(Screen.FormAEditor.route)
                },
                onViewPdf = { _, _ ->
                    navController.navigate(Screen.Documents.route)
                }
            )
        }

        composable(Screen.FormAEditor.route) {
            FormAEditorScreen(
                initialClaimant = activeClaimant,
                initialClaim = activeClaim,
                onNavigateBack = { navController.popBackStack() },
                onGeneratePdf = { _, _ ->
                    navController.navigate(Screen.Documents.route)
                }
            )
        }

        composable(Screen.Documents.route) {
            DocumentsScreen(
                onNavigateBack = { navController.popBackStack() }
            )
        }

        composable(Screen.FrcLetters.route) {
            FrcLettersScreen(
                onNavigateBack = { navController.popBackStack() }
            )
        }

        composable(Screen.AiAssistant.route) {
            AiAssistantScreen(
                onNavigateBack = { navController.popBackStack() }
            )
        }

        composable(Screen.Profile.route) {
            ProfileScreen(
                onNavigateBack = { navController.popBackStack() },
                onSignOut = {
                    navController.navigate(Screen.Login.route) {
                        popUpTo(Screen.Dashboard.route) { inclusive = true }
                    }
                }
            )
        }
    }
}
