# Vercel 部署指南

本指南将详细说明如何将您的天气应用部署到 Vercel 平台。

## ⚡ 快速解决部署问题

**如果您遇到 `vite: command not found` 错误**，项目已经包含了解决方案：

✅ **vercel.json** - 已配置正确的构建命令
✅ **package.json** - 已指定 Node.js 版本要求
✅ **构建脚本** - 已验证本地构建正常

直接按照下面的部署步骤操作即可！

## 📋 部署前准备

### 1. 确保项目完整性

在部署前，请确认以下文件存在且配置正确：

- ✅ `package.json` - 包含所有依赖
- ✅ `vite.config.js` - Vite 配置文件
- ✅ `.env.example` - 环境变量模板
- ✅ `src/` 目录 - 所有源代码
- ✅ Supabase 项目已创建并配置

### 2. 检查构建命令

确认 `package.json` 中的构建脚本：

```json
{
  "scripts": {
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

## 🚀 部署步骤

### 步骤 1: 准备代码仓库

#### 选项 A: 使用 GitHub（推荐）

1. **创建 GitHub 仓库**
   - 访问 [GitHub](https://github.com)
   - 点击 "New repository"
   - 仓库名称：`weather-app`（或您喜欢的名称）
   - 设置为 Public 或 Private
   - 点击 "Create repository"

2. **推送代码到 GitHub**
   ```bash
   # 在项目根目录执行
   git init
   git add .
   git commit -m "Initial commit: Weather app with authentication"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/weather-app.git
   git push -u origin main
   ```

#### 选项 B: 使用 Vercel CLI（直接部署）

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

### 步骤 2: 在 Vercel 上创建项目

#### 方法 A: 通过 GitHub 连接（推荐）

1. **访问 Vercel Dashboard**
   - 打开 [vercel.com](https://vercel.com)
   - 使用 GitHub 账户登录

2. **导入项目**
   - 点击 "New Project"
   - 选择您的 GitHub 仓库
   - 点击 "Import"

3. **配置项目设置**
   - **Project Name**: `weather-app`
   - **Framework Preset**: Vite
   - **Root Directory**: `./`（默认）
   - **Build Command**: `npm run build`（自动检测）
   - **Output Directory**: `dist`（自动检测）
   - **Install Command**: `npm install`（自动检测）

#### 方法 B: 使用 CLI 直接部署

```bash
# 在项目根目录执行
vercel

# 按照提示操作：
# ? Set up and deploy "~/Desktop/weather/weather"? [Y/n] y
# ? Which scope do you want to deploy to? [选择您的账户]
# ? Link to existing project? [N/y] n
# ? What's your project's name? weather-app
# ? In which directory is your code located? ./
```

### 步骤 3: 配置环境变量

在 Vercel Dashboard 中配置环境变量：

1. **进入项目设置**
   - 在 Vercel Dashboard 中选择您的项目
   - 点击 "Settings" 标签
   - 选择 "Environment Variables"

2. **添加环境变量**
   
   添加以下环境变量：
   
   | Name | Value | Environment |
   |------|-------|-------------|
   | `VITE_SUPABASE_URL` | `https://your-project-ref.supabase.co` | Production, Preview, Development |
   | `VITE_SUPABASE_ANON_KEY` | `your-anon-key-here` | Production, Preview, Development |

   **重要提示**：
   - 将 `your-project-ref` 替换为您的 Supabase 项目 URL
   - 将 `your-anon-key-here` 替换为您的 Supabase anon key
   - 确保选择所有环境（Production, Preview, Development）

### 步骤 4: 配置 Supabase 重定向 URL

1. **在 Supabase Dashboard 中**
   - 进入您的 Supabase 项目
   - 点击 "Authentication" → "Settings"
   - 在 "Site URL" 中添加您的 Vercel 域名：
     ```
     https://your-app-name.vercel.app
     ```
   - 在 "Redirect URLs" 中添加：
     ```
     https://your-app-name.vercel.app
     https://your-app-name.vercel.app/**
     ```

### 步骤 5: 部署项目

#### 如果使用 GitHub 连接：

1. **自动部署**
   - Vercel 会自动检测到您的推送
   - 每次推送到 `main` 分支都会触发自动部署

2. **手动触发部署**
   - 在 Vercel Dashboard 中点击 "Deployments"
   - 点击 "Redeploy" 按钮

#### 如果使用 CLI：

```bash
# 部署到生产环境
vercel --prod
```

### 步骤 6: 验证部署

1. **检查部署状态**
   - 在 Vercel Dashboard 中查看部署日志
   - 确认构建成功（绿色勾号）

2. **测试应用功能**
   - 访问您的 Vercel 域名
   - 测试登录注册功能
   - 验证天气数据加载
   - 确认时间选择同步功能

## 🔧 高级配置

### 自定义域名（可选）

1. **在 Vercel Dashboard 中**
   - 进入项目设置
   - 点击 "Domains"
   - 添加您的自定义域名
   - 按照提示配置 DNS 记录

### 性能优化

1. **启用 Edge Functions**
   - Vercel 自动优化静态资源
   - 全球 CDN 加速

2. **构建优化**
   ```javascript
   // vite.config.js
   export default {
     build: {
       rollupOptions: {
         output: {
           manualChunks: {
             vendor: ['react', 'react-dom'],
             router: ['react-router-dom'],
             supabase: ['@supabase/supabase-js']
           }
         }
       }
     }
   }
   ```

## 🐛 常见问题解决

### 问题 1: 构建失败 - "vite: command not found"

**错误**: 部署时出现 `sh: line 1: vite: command not found` 和 `Error: Command "vite build" exited with 127`

**原因**: Vercel 没有正确安装项目依赖

**解决方案**:

#### 方法一：确保 package.json 正确配置
```json
{
  "scripts": {
    "build": "vite build"
  },
  "devDependencies": {
    "vite": "^4.0.0"
  }
}
```

#### 方法二：创建 vercel.json 配置文件
在项目根目录创建 `vercel.json`：
```json
{
  "buildCommand": "npm install && npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

#### 方法三：检查 Node.js 版本
在 package.json 中指定 Node.js 版本：
```json
{
  "engines": {
    "node": ">=18.0.0"
  }
}
```

#### 方法四：强制重新安装依赖
在 Vercel Dashboard 中：
1. 进入项目设置
2. 找到 "Build & Development Settings"
3. 设置 Install Command 为：`npm ci`
4. 设置 Build Command 为：`npm run build`

#### 方法五：使用 vercel-build 脚本
项目已添加专门的 Vercel 构建脚本：
```json
{
  "scripts": {
    "vercel-build": "vite build"
  }
}
```
在 Vercel Dashboard 中设置 Build Command 为：`npm run vercel-build`

#### 方法六：完全重新部署
1. 在 Vercel Dashboard 中删除当前项目
2. 清理本地缓存：
   ```bash
   rm -rf node_modules
   rm package-lock.json
   npm install
   npm run build
   ```
3. 重新推送到 GitHub
4. 在 Vercel 重新导入项目

#### 方法七：使用 Node.js 版本文件
项目已包含 `.nvmrc` 文件指定 Node.js 18，确保 Vercel 使用正确版本。

#### 方法八：解决嵌套文件夹问题

**问题**：如果您的 Git 仓库结构是这样的：
```
my-repo/
  └── weather/  # 实际的项目文件夹
      ├── package.json
      ├── src/
      └── ...
```

**解决方案 A：配置 Root Directory（推荐）**
1. 在 Vercel Dashboard 中进入项目设置
2. 找到 "Build & Development Settings"
3. 设置 **Root Directory** 为：`weather`（您的实际项目文件夹名）
4. 重新部署

**解决方案 B：重新组织 Git 仓库**
1. 将项目文件移动到仓库根目录：
   ```bash
   # 在本地仓库根目录执行
   mv weather/* .
   mv weather/.* . 2>/dev/null || true
   rmdir weather
   git add .
   git commit -m "Move project files to root directory"
   git push
   ```

**解决方案 C：使用子目录部署**
在 vercel.json 中添加：
```json
{
  "buildCommand": "cd weather && npm install && npm run build",
  "outputDirectory": "weather/dist",
  "installCommand": "cd weather && npm install"
}
```

### 问题 2: 其他构建失败

**错误**: `Module not found` 或依赖问题

**解决方案**:
```bash
# 清理并重新安装依赖
rm -rf node_modules package-lock.json
npm install
npm run build  # 本地测试构建
```

### 问题 2: 环境变量未生效

**错误**: Supabase 连接失败

**解决方案**:
1. 确认环境变量名称以 `VITE_` 开头
2. 重新部署项目使环境变量生效
3. 检查 Supabase URL 和 Key 是否正确

### 问题 3: 路由 404 错误

**错误**: 刷新页面时出现 404

**解决方案**:
创建 `public/_redirects` 文件：
```
/*    /index.html   200
```

或者在 `vercel.json` 中配置：
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### 问题 4: 认证重定向问题

**错误**: 登录后无法正确重定向

**解决方案**:
1. 确认 Supabase 中的 Site URL 配置正确
2. 添加所有可能的重定向 URL
3. 检查 HTTPS 配置

## 📊 部署后监控

### 1. Vercel Analytics

- 在项目设置中启用 Analytics
- 监控页面性能和用户访问

### 2. 错误监控

```javascript
// 在 main.jsx 中添加错误边界
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});
```

### 3. 性能监控

- 使用 Vercel 的 Web Vitals 监控
- 定期检查加载速度和用户体验指标

## 🎉 部署完成

恭喜！您的天气应用现在已经成功部署到 Vercel 上。

**您的应用现在具备：**

- ✅ 全球 CDN 加速
- ✅ 自动 HTTPS
- ✅ 持续部署（CI/CD）
- ✅ 无服务器架构
- ✅ 高可用性和扩展性

**访问您的应用：**
- 生产环境：`https://your-app-name.vercel.app`
- 预览环境：每个 PR 都会生成预览链接

**后续维护：**
- 推送代码到 GitHub 会自动触发部署
- 在 Vercel Dashboard 中监控应用状态
- 定期更新依赖和安全补丁

享受您的云端天气应用吧！🌤️☁️