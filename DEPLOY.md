# 商标交易平台 - 完整部署指南

## 方式一：GitHub Actions自动构建（推荐）

### 步骤1：安装Git

下载地址: https://git-scm.com/downloads

或使用PowerShell安装:
```powershell
winget install Git.Git
```

### 步骤2：配置Git

```powershell
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
```

### 步骤3：创建GitHub仓库

1. 访问 https://github.com/new
2. 创建新仓库，名称如: `trademark-miniapp`
3. 不要勾选 "Add a README file"

### 步骤4：推送代码

```powershell
# 进入项目目录
cd C:\Users\Administrator\WorkBuddy\20260601182538\trademark-miniapp

# 初始化Git
git init

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/trademark-miniapp.git

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 推送到GitHub
git push -u origin main
```

### 步骤5：等待自动构建

推送后，GitHub Actions会自动开始构建：

1. 进入你的GitHub仓库
2. 点击 **Actions** 标签
3. 查看构建进度

### 步骤6：下载APK

构建完成后：
1. 点击构建记录
2. 在 **Artifacts** 中下载 `app-release`
3. 解压得到 `app-release.apk`

---

## 方式二：使用GitHub令牌

### 方法A：使用令牌推送

```powershell
# 设置远程仓库（使用你的令牌）
git remote set-url origin https://你的令牌@github.com/你的用户名/trademark-miniapp.git

# 推送
git push -u origin main
```

### 方法B：创建仓库并推送

```powershell
# 使用GitHub API创建仓库
$token = "你的GitHub令牌"
$headers = @{
    Authorization = "token $token"
    Accept = "application/vnd.github.v3+json"
}
$body = @{
    name = "trademark-miniapp"
    private = $false
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $headers -Body $body
```

---

## 方式三：本地构建

### 环境要求

| 工具 | 版本 | 下载地址 |
|------|------|----------|
| Flutter | 3.16+ | https://flutter.dev |
| Android Studio | 最新 | https://developer.android.com/studio |
| Java | 17+ | https://adoptium.net |

### 构建命令

```powershell
# 进入Flutter项目目录
cd flutter_app

# 获取依赖
flutter pub get

# 构建APK
flutter build apk --release

# APK位置
# build/app/outputs/flutter-apk/app-release.apk
```

---

## GitHub Actions工作流说明

创建的 `.github/workflows/flutter-build.yml` 会自动执行：

| 任务 | 说明 |
|------|------|
| build-android | 构建Android APK |
| build-ios | 构建iOS产物 |
| build-web | 构建Web版本 |
| build-backend | 构建后端Docker镜像 |

---

## 常见问题

### Q: Git命令找不到？
A: 安装Git后重启PowerShell或使用完整路径：
```powershell
& "C:\Program Files\Git\bin\git.exe" init
```

### Q: 推送失败？
A: 检查网络连接，或使用GitHub令牌：
```powershell
git remote set-url origin https://令牌@github.com/用户名/仓库名.git
```

### Q: 构建失败？
A: 查看Actions日志，通常是依赖问题。确保 `pubspec.yaml` 正确。

---

## 项目文件结构

```
trademark-miniapp/
├── .github/
│   └── workflows/
│       └── flutter-build.yml    # GitHub Actions配置
├── flutter_app/                  # Flutter跨平台应用
├── server/                       # Node.js后端
├── admin/                        # Vue3管理后台
├── install.ps1                   # 自动安装脚本
├── push-to-github.ps1            # 推送到GitHub脚本
└── README.md                     # 项目说明
```

---

## 下一步

1. ✅ 代码已准备就绪
2. ⏳ 安装Git
3. ⏳ 创建GitHub仓库
4. ⏳ 推送代码
5. ⏳ 下载构建好的APK
