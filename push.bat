@echo off
chcp 65001 >nul
echo ========================================
echo   商标交易平台 - 一键部署到GitHub
echo ========================================
echo.

REM 检查Git
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未找到 Git
    echo.
    echo 请先安装Git:
    echo https://git-scm.com/downloads
    echo.
    echo 或使用 winget 安装:
    echo winget install Git.Git
    echo.
    pause
    exit /b 1
)

REM 配置Git（如果未配置）
git config user.name >nul 2>&1
if %errorlevel% neq 0 (
    echo 配置Git用户信息...
    git config --global user.name "Trademark App"
    git config --global user.email "app@trademark.com"
)

REM 初始化仓库
if not exist .git (
    echo 初始化Git仓库...
    git init
)

REM 检查远程仓库
git remote get-url origin >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo 请输入GitHub仓库地址:
    echo 示例: https://github.com/用户名/仓库名.git
    echo.
    set /p REPO_URL="> "
    
    if "%REPO_URL%"=="" (
        echo 错误: 未输入仓库地址
        pause
        exit /b 1
    )
    
    git remote add origin %REPO_URL%
)

echo.
echo 添加文件到暂存区...
git add .

echo.
echo 当前状态:
git status --short

echo.
echo 提交更改...
git commit -m "更新: %date% %time%"

echo.
echo 推送到GitHub...
git push -u origin main 2>nul
if %errorlevel% neq 0 (
    git push -u origin master 2>nul
)

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   推送成功!
    echo ========================================
    echo.
    echo GitHub Actions将自动开始构建...
    echo 请查看 Actions 标签页
) else (
    echo.
    echo 推送失败，请检查:
    echo 1. 网络连接是否正常
    echo 2. 仓库地址是否正确
    echo 3. 是否有推送权限
)

echo.
pause
