# 剧本杀在线房间 MVP

一个可部署的静态网页原型，支持：

- 简单昵称创建/加入房间
- Firebase Realtime Database 云端实时同步
- 真人玩家 + AI 玩家补位
- 3 个内置剧本
- 阶段推进：开场、自由讨论、搜证、质问、投票、真相揭晓
- AI 玩家规则化发言、隐瞒、怀疑和投票

## 本地运行

可以直接打开 `index.html`，或运行：

```bash
python -m http.server 8000
```

然后访问：

```text
http://127.0.0.1:8000
```

## 开启真正多人同步

当前项目是静态站点，所以实时房间需要一个云数据库。这个 MVP 使用 Firebase Realtime Database。

1. 进入 Firebase Console，创建项目。
2. 创建一个 Web App。
3. 创建 Realtime Database。
4. 测试阶段可以先把规则设为：

```json
{
  "rules": {
    "rooms": {
      "$roomId": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```

5. 复制 Firebase Web App 配置，格式类似：

```json
{
  "apiKey": "xxx",
  "authDomain": "xxx.firebaseapp.com",
  "databaseURL": "https://xxx-default-rtdb.firebaseio.com",
  "projectId": "xxx",
  "storageBucket": "xxx.appspot.com",
  "messagingSenderId": "xxx",
  "appId": "xxx"
}
```

6. 在网页创建房间或加入房间时，勾选“开启云端实时同步”，粘贴这段 JSON。
7. 创建房间后复制邀请链接，朋友打开链接、输入昵称、粘贴同一段 Firebase JSON，即可进入同一个实时房间。

## 部署

这是静态站点，可以直接部署到 Vercel、Netlify、Render Static Site 或 Railway 静态服务。

Vercel 最简单流程：

1. 把这个文件夹上传到 GitHub。
2. Vercel 导入仓库。
3. Framework Preset 选择 `Other`。
4. Build Command 留空。
5. Output Directory 留空或填 `.`。

## 后续可升级

- 把 Firebase 配置放入部署环境变量，不让玩家每次粘贴。
- 加房主权限，只允许房主推进阶段。
- 给每个真人玩家显示不同私人信息。
- 接入大模型 API，让 AI 玩家根据聊天记录动态推理和撒谎。
- 增加账号、战绩、房间列表和剧本编辑器。
