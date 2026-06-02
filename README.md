# 商标交易平台 - 项目说明

## 项目结构

```
trademark-miniapp/
├── flutter_app/          # Flutter跨平台应用
│   ├── android/          # Android配置
│   ├── ios/              # iOS配置
│   ├── ohos/             # 鸿蒙配置
│   └── lib/              # Dart源码
├── server/               # Node.js后端API
├── admin/                # Vue3管理后台
└── miniprogram/          # 微信小程序(原始)
```

## 快速开始

### 方式一：自动安装（推荐）

双击运行 `install.bat` 或在PowerShell中执行：

```powershell
.\install.ps1 -Action all
```

### 方式二：手动安装

#### 1. 检查环境

```powershell
.\install.ps1 -Action check
```

#### 2. 安装依赖

```powershell
.\install.ps1 -Action install
```

#### 3. 构建项目

```powershell
.\install.ps1 -Action build
```

## 环境要求

| 工具 | 版本要求 | 下载地址 |
|------|----------|----------|
| Flutter | 3.0+ | https://flutter.dev |
| Node.js | 18+ | https://nodejs.org |
| Java | 17+ | https://adoptium.net |
| Android SDK | API 21+ | https://developer.android.com |

## 启动服务

### 后端服务

```bash
cd server
npm run dev
```

访问: http://localhost:3000

### 管理后台

```bash
cd admin
npm run dev
```

访问: http://localhost:8080

### Flutter应用

```bash
cd flutter_app
flutter run
```

## 构建发布

### Android APK

```bash
cd flutter_app
flutter build apk --release
```

输出: `build/app/outputs/flutter-apk/app-release.apk`

### iOS

```bash
cd flutter_app
flutter build ios --release
```

### 鸿蒙

使用 DevEco Studio 打开 `ohos` 目录进行构建。

## 功能特性

- ✅ 跨平台支持 (Android/iOS/鸿蒙)
- ✅ 双语支持 (中文/维吾尔语)
- ✅ RTL布局支持
- ✅ 交易确认流程
- ✅ AI智能客服
- ✅ 后台管理系统

## 技术栈

- **前端**: Flutter 3.x
- **后端**: Node.js + Express
- **数据库**: MongoDB
- **管理后台**: Vue3 + Element Plus
- **AI服务**: OpenAI API

## 许可证

MIT License
