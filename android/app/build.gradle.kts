import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val gradleProps = Properties().apply { rootProject.file("gradle.properties").inputStream().use(::load) }
val portalUrl = (gradleProps.getProperty("HOTEL_PORTAL_URL") ?: "https://REPLACE-WITH-HOTEL-RUDRA-PORTAL.example").replace("\\", "\\\\").replace("\"", "\\\"")

android {
    namespace = "in.hotelrudra.app"
    compileSdk = 35
    defaultConfig {
        applicationId = "in.hotelrudra.app"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "0.1.0"
    }
    flavorDimensions += "access"
    productFlavors {
        create("owner") {
            dimension = "access"
            applicationIdSuffix = ".owner"
            resValue("string", "app_name", "Rudra Owner")
            buildConfigField("String", "PORTAL_URL", "\"$portalUrl/owner\"")
        }
        create("staff") {
            dimension = "access"
            applicationIdSuffix = ".staff"
            resValue("string", "app_name", "Rudra Staff")
            buildConfigField("String", "PORTAL_URL", "\"$portalUrl/staff\"")
        }
    }
    buildFeatures { buildConfig = true }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    kotlinOptions { jvmTarget = "17" }
}
