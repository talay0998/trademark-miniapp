# 使用GitHub Actions自动构建

本项目使用GitHub Actions自动构建多平台应用。

## 快速开始

### 1. 推送代码到GitHub

```bash
# 初始化Git仓库
git init

# 添加远程仓库
git remote add origin https://github.com/你的用户名/trademark-miniapp.git

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 推送到GitHub
git push -u origin main
```

### 2. 自动构建

推送代码后，GitHub Actions会自动触发构建：

- **Android APK**: 自动构建并上传到Artifacts
- **iOS**: 构建iOS产物（需要签名才能发布）
- **Web**: 构建Web版本

### 3. 下载APK

1. 进入GitHub仓库
2. 点击 **Actions** 标签
3. 选择最新的构建记录
4. 在 **Artifacts** 中下载 `app-release`

## 手动触发构建

在GitHub仓库页面：

1. 点击 **Actions** 标签
2. 选择 **Flutter Build** 工作流
3. 点击 **Run workflow**

## 构建产物

| 平台 | 产物名称 | 说明 |
|------|----------|------|
| Android | app-release.apk | 可直接安装 |
| iOS | ios-build | 需要Xcode签名 |
| Web | web-build | 可部署到静态服务器 |

## 自动发布

每次推送到main分支，会自动创建Release并附带APK文件。

## 配置GitHub令牌

如果需要私有仓库或特殊权限：

1. 进入仓库 Settings → Secrets and variables → Actions
2. 添加 `GITHUB_TOKEN`（默认已有）
3. 添加其他需要的密钥

## 本地测试

```bash
# 测试Android构建
cd flutter_app
flutter build apk --release

# 测试Web构建
flutter build web --release
```
