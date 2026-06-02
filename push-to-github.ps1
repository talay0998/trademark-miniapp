# 推送代码到GitHub并触发自动构建

param(
    [string]$RepoUrl = "",
    [string]$Branch = "main"
)

$ErrorActionPreference = "Continue"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  商标交易平台 - GitHub自动构建" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查Git
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "错误: Git未安装" -ForegroundColor Red
    Write-Host "请先安装Git: https://git-scm.com/downloads" -ForegroundColor Yellow
    exit 1
}

# 初始化Git仓库
if (-not (Test-Path ".git")) {
    Write-Host "初始化Git仓库..." -ForegroundColor Yellow
    git init
}

# 检查远程仓库
$remoteUrl = git remote get-url origin 2>$null
if (-not $remoteUrl) {
    if ([string]::IsNullOrEmpty($RepoUrl)) {
        Write-Host "请输入GitHub仓库地址:" -ForegroundColor Yellow
        Write-Host "示例: https://github.com/用户名/仓库名.git" -ForegroundColor Gray
        $RepoUrl = Read-Host ">"
    }
    
    if ([string]::IsNullOrEmpty($RepoUrl)) {
        Write-Host "错误: 未输入仓库地址" -ForegroundColor Red
        exit 1
    }
    
    git remote add origin $RepoUrl
    $remoteUrl = $RepoUrl
}

Write-Host "远程仓库: $remoteUrl" -ForegroundColor Green
Write-Host ""

# 添加文件
Write-Host "添加文件到暂存区..." -ForegroundColor Yellow
git add .

# 显示状态
Write-Host "当前状态:" -ForegroundColor Yellow
git status --short
Write-Host ""

# 提交
$commitMsg = "更新: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
Write-Host "提交信息: $commitMsg" -ForegroundColor Yellow
git commit -m $commitMsg

# 推送
Write-Host "推送到GitHub..." -ForegroundColor Yellow
git push -u origin $Branch 2>$null

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  推送成功!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "GitHub Actions将自动开始构建..." -ForegroundColor Cyan
    
    # 提取仓库URL
    $repoPage = $remoteUrl -replace '\.git$', ''
    Write-Host "请访问: $repoPage/actions" -ForegroundColor White
}
else {
    Write-Host "推送失败，请检查网络或权限" -ForegroundColor Red
    Write-Host "可能需要设置GitHub令牌:" -ForegroundColor Yellow
    Write-Host "git config --global user.name '你的名字'" -ForegroundColor Gray
    Write-Host "git config --global user.email '你的邮箱'" -ForegroundColor Gray
}
