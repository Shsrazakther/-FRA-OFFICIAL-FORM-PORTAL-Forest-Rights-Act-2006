package org.fraportal.app.ui.theme

import android.app.Activity
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

private val DarkColorScheme = darkColorScheme(
    primary = ForestGreenPrimary,
    onPrimary = TextPrimary,
    secondary = AccentEmerald,
    onSecondary = DarkNavyBg,
    tertiary = AccentAmber,
    background = DarkNavyBg,
    surface = DarkNavySurface,
    onBackground = TextPrimary,
    onSurface = TextPrimary,
    surfaceVariant = DarkNavyCard,
    outline = BorderSlate
)

private val LightColorScheme = lightColorScheme(
    primary = ForestGreenPrimary,
    onPrimary = TextPrimary,
    secondary = ForestGreenDark,
    onSecondary = TextPrimary,
    tertiary = AccentAmber,
    background = LightBg,
    surface = LightSurface,
    onBackground = DarkNavyBg,
    onSurface = DarkNavyBg,
    surfaceVariant = LightCard,
    outline = BorderSlate
)

@Composable
fun FraOfficialFormPortalTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) DarkColorScheme else LightColorScheme
    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            window.statusBarColor = colorScheme.background.toArgb()
            WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = !darkTheme
        }
    }

    Material3Theme(
        colorScheme = colorScheme,
        content = content
    )
}
