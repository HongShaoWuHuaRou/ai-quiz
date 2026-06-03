# AI知识刷题系统 — 免费云部署指南

## 架构

```
用户浏览器
    │
    ▼
Vercel (前端) ──API 调用──→  Render (后端) ──数据库──→  Supabase (PostgreSQL)
                                 ▲
                        每5分钟 ping /api/health
                                 │
                         UptimeRobot (保活)
```

## 准备工作

1. 一个 [GitHub](https://github.com) 账号
2. 把本项目推送到 GitHub 仓库

```bash
cd E:\AI培训\ai-quiz
git init
git add .
git commit -m "feat: AI quiz system ready for cloud deploy"
git remote add origin https://github.com/你的用户名/ai-quiz.git
git push -u origin main
```

---

## 第一步：Supabase（数据库）

1. 打开 [supabase.com](https://supabase.com)，用 GitHub 登录
2. 点击 **New project**
   - Name: `ai-quiz`
   - Database Password: 设一个密码（记住它）
   - Region: 选离你最近的（如 Singapore / Tokyo）
   - 点击 Create project，等 1-2 分钟
3. 进 SQL Editor → 粘贴 `backend/init_supabase.sql` 全部内容 → 点 Run
4. 进 Settings → Database → 找到 **Connection string** → 复制 `DATABASE_URL`
   - 格式：`postgresql://postgres:你的密码@db.xxx.supabase.co:5432/postgres`
   - **把 `[YOUR-PASSWORD]` 替换成你设的密码**

---

## 第二步：导入题库

在你本地电脑上运行（确保装了 `psycopg2-binary`）：

```bash
cd E:\AI培训\ai-quiz\backend
pip install psycopg2-binary
set DATABASE_URL=postgresql://postgres:你的密码@db.xxx.supabase.co:5432/postgres
python import_data.py ../../questions.json
```

看到 `Imported XXX questions successfully.` 就说明导入成功。

---

## 第三步：Render（后端）

1. 打开 [render.com](https://render.com)，用 GitHub 登录
2. 点击 **New +** → **Web Service**
3. 选择你的 GitHub 仓库 `ai-quiz`
4. 配置：
   - **Name**: `ai-quiz-api`
   - **Root Directory**: `backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path**: `/api/health`
5. 在 **Environment Variables** 添加：
   - Key: `DATABASE_URL`
   - Value: 第一步复制的 Supabase 连接字符串
6. 选 **Free** 实例 → **Create Web Service**
7. 等部署完成（约 3-5 分钟）
8. 复制 Render 给你的域名（如 `ai-quiz-api.onrender.com`）

验证：浏览器访问 `https://ai-quiz-api.onrender.com/api/health`，看到 `{"status":"ok"}` 即成功。

---

## 第四步：Vercel（前端）

1. 打开 [vercel.com](https://vercel.com)，用 GitHub 登录
2. 点击 **Add New** → **Project**
3. 选择你的 GitHub 仓库 `ai-quiz`
4. 配置：
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite（一般自动检测）
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. 在 **Environment Variables** 添加：
   - Key: `VITE_API_BASE_URL`
   - Value: `https://ai-quiz-api.onrender.com`（第三步的 Render 域名）
6. 点击 **Deploy**
7. 等 1-2 分钟部署完成
8. Vercel 会给你一个域名（如 `ai-quiz.vercel.app`）

验证：打开 Vercel 域名，能正常刷题，说明前后端联通了！

---

## 第五步：UptimeRobot（保活，防止 Render 休眠）

1. 打开 [uptimerobot.com](https://uptimerobot.com)
2. 注册一个免费账号
3. 点击 **Add New Monitor** → **HTTP(s)**
   - **URL**: `https://ai-quiz-api.onrender.com/api/health`
   - **Monitoring Interval**: 5 minutes
   - 点击 Create Monitor
4. 搞定！UptimeRobot 会每 5 分钟 ping 一次你的后端，Render 就不会休眠了。

---

## 完成 🎉

现在别人可以通过 **Vercel 域名**从任何地方访问你的 AI 刷题系统了。

### 后续维护

| 操作 | 怎么做 |
|------|--------|
| 添加新题目 | 更新 `questions.json` → 重新跑 `import_data.py` |
| 后端挂了 | 去 Render Dashboard 看日志 |
| 数据库丢了 | 去 Supabase Dashboard 检查 |
| 更新前端 | 改完代码 `git push`，Vercel 自动重新部署 |
| 更新后端 | 改完代码 `git push`，Render 自动重新部署 |
