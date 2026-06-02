# 商标交易平台 - 自动安装部署脚本
# 检查本地环境，如没有需要的文件则从服务器下载

param(
    [string]$ServerUrl = "http://43.242.201.234:8080",
    [string]$Action = "all"
)

$ErrorActionPreference = "Continue"
$ProjectRoot = $PSScriptRoot

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  商标交易平台 - 自动安装部署脚本" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查命令是否存在
function Test-Command {
    param($Command)
    $null -ne (Get-Command $Command -ErrorAction SilentlyContinue)
}

# 下载文件
function Download-File {
    param($Url, $Output)
    Write-Host "  下载: $Url" -ForegroundColor Yellow
    try {
        $webClient = New-Object System.Net.WebClient
        $webClient.DownloadFile($Url, $Output)
        Write-Host "  完成: $Output" -ForegroundColor Green
        return $true
    }
    catch {
        Write-Host "  失败: $_" -ForegroundColor Red
        return $false
    }
}

# 检查Flutter环境
function Check-Flutter {
    Write-Host "[1/6] 检查 Flutter 环境..." -ForegroundColor Cyan
    
    if (Test-Command "flutter") {
        $flutterVersion = flutter --version 2>&1 | Select-String "Flutter"
        Write-Host "  ✓ Flutter 已安装: $flutterVersion" -ForegroundColor Green
        return $true
    }
    else {
        Write-Host "  ✗ Flutter 未安装" -ForegroundColor Red
        Write-Host "  正在尝试从服务器下载..." -ForegroundColor Yellow
        
        $flutterZip = "$env:TEMP\flutter_sdk.zip"
        $flutterUrl = "$ServerUrl/downloads/flutter_sdk.zip"
        
        if (Download-File $flutterUrl $flutterZip) {
            Write-Host "  解压 Flutter SDK..." -ForegroundColor Yellow
            Expand-Archive -Path $flutterZip -DestinationPath "C:\flutter" -Force
            
            # 添加到环境变量
            $env:Path += ";C:\flutter\bin"
            [Environment]::SetEnvironmentVariable("Path", $env:Path, "User")
            
            Write-Host "  ✓ Flutter 安装完成" -ForegroundColor Green
            return $true
        }
        else {
            Write-Host "  请手动安装 Flutter: https://flutter.dev/docs/get-started/install" -ForegroundColor Yellow
            return $false
        }
    }
}

# 检查Node.js环境
function Check-NodeJS {
    Write-Host "[2/6] 检查 Node.js 环境..." -ForegroundColor Cyan
    
    if (Test-Command "node") {
        $nodeVersion = node --version
        Write-Host "  ✓ Node.js 已安装: $nodeVersion" -ForegroundColor Green
        return $true
    }
    else {
        Write-Host "  ✗ Node.js 未安装" -ForegroundColor Red
        Write-Host "  正在尝试从服务器下载..." -ForegroundColor Yellow
        
        $nodeMsi = "$env:TEMP\nodejs.msi"
        $nodeUrl = "$ServerUrl/downloads/nodejs.msi"
        
        if (Download-File $nodeUrl $nodeMsi) {
            Write-Host "  安装 Node.js..." -ForegroundColor Yellow
            Start-Process msiexec.exe -ArgumentList "/i $nodeMsi /quiet /norestart" -Wait
            Write-Host "  ✓ Node.js 安装完成" -ForegroundColor Green
            return $true
        }
        else {
            Write-Host "  请手动安装 Node.js: https://nodejs.org/" -ForegroundColor Yellow
            return $false
        }
    }
}

# 检查Java环境
function Check-Java {
    Write-Host "[3/6] 检查 Java 环境..." -ForegroundColor Cyan
    
    if (Test-Command "java") {
        $javaVersion = java -version 2>&1 | Select-String "version"
        Write-Host "  ✓ Java 已安装: $javaVersion" -ForegroundColor Green
        return $true
    }
    else {
        Write-Host "  ✗ Java 未安装" -ForegroundColor Red
        Write-Host "  正在尝试从服务器下载..." -ForegroundColor Yellow
        
        $javaExe = "$env:TEMP\java_installer.exe"
        $javaUrl = "$ServerUrl/downloads/java_installer.exe"
        
        if (Download-File $javaUrl $javaExe) {
            Write-Host "  安装 Java..." -ForegroundColor Yellow
            Start-Process $javaExe -ArgumentList "INSTALL_SILENT=Enable" -Wait
            Write-Host "  ✓ Java 安装完成" -ForegroundColor Green
            return $true
        }
        else {
            Write-Host "  请手动安装 Java: https://adoptium.net/" -ForegroundColor Yellow
            return $false
        }
    }
}

# 检查Android SDK
function Check-AndroidSDK {
    Write-Host "[4/6] 检查 Android SDK..." -ForegroundColor Cyan
    
    $androidHome = $env:ANDROID_HOME
    if (-not $androidHome) {
        $androidHome = $env:ANDROID_SDK_ROOT
    }
    
    if ($androidHome -and (Test-Path $androidHome)) {
        Write-Host "  ✓ Android SDK 已安装: $androidHome" -ForegroundColor Green
        return $true
    }
    else {
        Write-Host "  ✗ Android SDK 未安装" -ForegroundColor Red
        Write-Host "  正在尝试从服务器下载..." -ForegroundColor Yellow
        
        $sdkZip = "$env:TEMP\android_sdk.zip"
        $sdkUrl = "$ServerUrl/downloads/android_sdk.zip"
        
        if (Download-File $sdkUrl $sdkZip) {
            Write-Host "  解压 Android SDK..." -ForegroundColor Yellow
            Expand-Archive -Path $sdkZip -DestinationPath "C:\Android\Sdk" -Force
            
            # 设置环境变量
            [Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Android\Sdk", "User")
            [Environment]::SetEnvironmentVariable("ANDROID_SDK_ROOT", "C:\Android\Sdk", "User")
            
            Write-Host "  ✓ Android SDK 安装完成" -ForegroundColor Green
            return $true
        }
        else {
            Write-Host "  请手动安装 Android Studio: https://developer.android.com/studio" -ForegroundColor Yellow
            return $false
        }
    }
}

# 安装后端依赖
function Install-Backend {
    Write-Host "[5/6] 安装后端依赖..." -ForegroundColor Cyan
    
    $serverPath = Join-Path $ProjectRoot "server"
    if (Test-Path $serverPath) {
        Set-Location $serverPath
        Write-Host "  安装 npm 依赖..." -ForegroundColor Yellow
        npm install
        Write-Host "  ✓ 后端依赖安装完成" -ForegroundColor Green
    }
    else {
        Write-Host "  后端目录不存在，跳过" -ForegroundColor Yellow
    }
}

# 安装Flutter依赖
function Install-Flutter {
    Write-Host "[6/6] 安装 Flutter 依赖..." -ForegroundColor Cyan
    
    $flutterPath = Join-Path $ProjectRoot "flutter_app"
    if (Test-Path $flutterPath) {
        Set-Location $flutterPath
        Write-Host "  运行 flutter pub get..." -ForegroundColor Yellow
        flutter pub get
        Write-Host "  ✓ Flutter 依赖安装完成" -ForegroundColor Green
    }
    else {
        Write-Host "  Flutter 目录不存在，跳过" -ForegroundColor Yellow
    }
}

# 构建项目
function Build-Project {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "  构建项目" -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Cyan
    
    # 构建后端
    Write-Host ""
    Write-Host "构建后端..." -ForegroundColor Yellow
    $serverPath = Join-Path $ProjectRoot "server"
    if (Test-Path $serverPath) {
        Set-Location $serverPath
        # 复制环境变量示例文件
        if (-not (Test-Path ".env")) {
            Copy-Item ".env.example" ".env"
            Write-Host "  已创建 .env 文件，请配置环境变量" -ForegroundColor Yellow
        }
    }
    
    # 构建Flutter
    Write-Host ""
    Write-Host "构建 Flutter Android APK..." -ForegroundColor Yellow
    $flutterPath = Join-Path $ProjectRoot "flutter_app"
    if (Test-Path $flutterPath) {
        Set-Location $flutterPath
        flutter build apk --release
        if ($LASTEXITCODE -eq 0) {
            Write-Host "  ✓ APK 构建成功: build\app\outputs\flutter-apk\app-release.apk" -ForegroundColor Green
        }
    }
}

# 主函数
function Main {
    Write-Host "服务器地址: $ServerUrl" -ForegroundColor Gray
    Write-Host "执行操作: $Action" -ForegroundColor Gray
    Write-Host ""
    
    switch ($Action) {
        "check" {
            Check-Flutter
            Check-NodeJS
            Check-Java
            Check-AndroidSDK
        }
        "install" {
            Install-Backend
            Install-Flutter
        }
        "build" {
            Build-Project
        }
        "all" {
            Check-Flutter
            Check-NodeJS
            Check-Java
            Check-AndroidSDK
            Install-Backend
            Install-Flutter
            Build-Project
        }
        default {
            Write-Host "未知操作: $Action" -ForegroundColor Red
            Write-Host "可用操作: check, install, build, all" -ForegroundColor Yellow
        }
    }
    
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "  部署完成!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
}

# 执行主函数
Main
