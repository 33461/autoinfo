$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$sdkRoot = if ($env:ANDROID_SDK_ROOT) { $env:ANDROID_SDK_ROOT } elseif ($env:ANDROID_HOME) { $env:ANDROID_HOME } else { '' }
$javaRoot = if (Test-Path 'D:\JAVA\bin\java.exe') { 'D:\JAVA' } else { $env:JAVA_HOME }

if (-not $sdkRoot) { throw 'ANDROID_SDK_ROOT or ANDROID_HOME is required.' }
if (-not (Test-Path (Join-Path $sdkRoot 'platforms\android-33'))) { throw 'Android SDK platform android-33 is required.' }
if (-not $javaRoot) { throw 'JAVA_HOME is required.' }

$env:ANDROID_SDK_ROOT = $sdkRoot
$env:ANDROID_HOME = $sdkRoot
$env:JAVA_HOME = $javaRoot
& (Join-Path $javaRoot 'bin\java.exe') -version

Push-Location $projectRoot
try {
    & (Join-Path $projectRoot 'scripts\sync-android.ps1')
    Push-Location (Join-Path $projectRoot 'android')
    try {
        if (Test-Path (Join-Path $projectRoot 'android\gradlew.bat')) {
            & (Join-Path $projectRoot 'android\gradlew.bat') assembleDebug
        } else {
            $gradle = Get-Command gradle -ErrorAction SilentlyContinue
            if (-not $gradle) { throw 'Gradle is required. Install Android Studio or Gradle and add it to PATH.' }
            & $gradle.Source assembleDebug
        }
    } finally {
        Pop-Location
    }
    $apk = Join-Path $projectRoot 'android\app\build\outputs\apk\debug\app-debug.apk'
    Write-Host "APK: $apk"
} finally {
    Pop-Location
}
