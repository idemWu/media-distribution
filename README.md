# 一键分发 · Mobile

纯客户端多平台内容分发 App（iOS / Android）。**无需自建服务器**，数据全部保存在本机。

## 当前功能（v1.0）

- **小红书**：选图/视频 → 编辑标题/标签 → 生成发布包 → 复制 → 跳转小红书 App 手动发布
- **发布历史**：本地 SQLite 存储，可回看、长按删除
- **即将支持**：抖音、快手、B 站（直连各平台官方 API）

## 技术栈

- [Expo](https://expo.dev) SDK 56 + React Native
- TypeScript
- expo-sqlite（本地历史）
- expo-image-picker（相册/相机）
- expo-clipboard（一键复制）

## 快速开始

### 环境要求

- Node.js 20+
- [Expo Go](https://expo.dev/go) App（真机调试）或 Android 模拟器

### 安装与运行

```bash
cd mobile
npm install
npm start
```

启动后：

- 扫描二维码 → 用 **Expo Go** 打开（iOS / Android）
- 按 `a` → Android 模拟器
- 按 `w` → Web 预览（功能有限）

### 构建正式包

```bash
# 需要 Expo 账号
npx eas build --platform android
npx eas build --platform ios
```

详见 [Expo 构建文档](https://docs.expo.dev/build/introduction/)。

## 项目结构

```
mobile/
├── app/                    Expo Router 页面
│   ├── (tabs)/index.tsx    发布流程（三步向导）
│   ├── (tabs)/history.tsx  发布历史
│   └── package/[id].tsx    发布包详情
├── components/             UI 组件
├── src/
│   ├── platforms/          各平台逻辑（xiaohongshu 已实现）
│   ├── services/           内容标准化
│   ├── db/                 本地 SQLite
│   └── types/              类型定义
└── constants/              主题色
```

## 与 Web/Server 版的关系

本 App **独立运行**，不依赖 `server/` 或 `frontend/`。

| 版本 | 架构 | 目录 |
|------|------|------|
| Web + Server（电脑版） | 自建后端 + Web 控制台 | `server/` + `frontend/` |
| Mobile（本 App） | 纯客户端，直连平台 | `mobile/` |

## 开源

MIT License

## 路线图

- [x] 小红书发布包生成
- [x] 本地发布历史
- [ ] 抖音 OAuth + 直传
- [ ] 快手 OAuth + 直传
- [ ] B 站 OAuth + 直传
- [ ] 多平台一键勾选发布
