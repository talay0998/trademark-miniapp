@echo off
chcp 65001 >nul
echo ========================================
echo   商标交易平台 - 一键安装部署
echo ========================================
echo.

REM 检查PowerShell
where powershell >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未找到 PowerShell
    pause
    exit /b 1
)

REM 运行安装脚本
powershell -ExecutionPolicy Bypass -File "%~dp0install.ps1" -Action all

echo.
echo 按任意键退出...
pause >nul
