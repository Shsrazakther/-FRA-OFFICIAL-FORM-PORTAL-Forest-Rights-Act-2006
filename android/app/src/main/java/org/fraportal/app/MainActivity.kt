package org.fraportal.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import org.fraportal.app.ui.navigation.FraNavGraph
import org.fraportal.app.ui.theme.DarkNavyBg
import org.fraportal.app.ui.theme.FraOfficialFormPortalTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            FraOfficialFormPortalTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = DarkNavyBg
                ) {
                    FraNavGraph()
                }
            }
        }
    }
}
