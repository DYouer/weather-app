# Supabase 配置指南

本文档介绍如何为天气应用配置 Supabase 用户认证和数据存储功能。

## 🚀 快速开始

### 1. 创建 Supabase 项目

1. 访问 [https://supabase.com](https://supabase.com)
2. 注册账户并登录
3. 点击 "New Project" 创建新项目
4. 填写项目信息：
    - **Name**: weather-app（或您喜欢的名称）
    - **Database Password**: 设置一个强密码
    - **Region**: 选择离您最近的区域
5. 等待项目创建完成（通常需要 1-2 分钟）

### 2. 获取项目配置

项目创建完成后：

1. 进入项目仪表板
2. 点击左侧菜单的 "Settings" → "API"
3. 复制以下信息：
    - **Project URL**: `https://your-project-ref.supabase.co`
    - **anon public key**: `eyJ...` (很长的字符串)

### 3. 配置环境变量

在项目根目录的 `.env` 文件中更新以下配置：

```env
# Supabase 配置
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

⚠️ **重要**: 请将 `your-project-ref` 和 `your-anon-key-here` 替换为您实际的项目信息。

### 4. 创建数据库表

1. 在 Supabase 仪表板中，点击左侧菜单的 "SQL Editor"
2. 点击 "New Query"
3. 复制 `supabase-schema.sql` 文件中的所有内容
4. 粘贴到 SQL 编辑器中
5. 点击 "Run" 执行脚本

### 5. 配置认证设置

1. 在 Supabase 仪表板中，点击 "Authentication" → "Settings"
2. 在 "Site URL" 中添加您的应用地址：
    - 开发环境: `http://localhost:5173`
    - 生产环境: 您的实际域名
3. 在 "Redirect URLs" 中添加相同的地址

## 📊 数据库结构

### user_preferences 表

| 字段名         | 类型      | 描述                                      |
| -------------- | --------- | ----------------------------------------- |
| id             | UUID      | 主键，自动生成                            |
| user_id        | UUID      | 用户 ID，关联到 auth.users                |
| selected_hours | JSONB     | 用户选择的时间点，如 `["06:00", "21:00"]` |
| created_at     | TIMESTAMP | 创建时间                                  |
| updated_at     | TIMESTAMP | 更新时间                                  |

### 安全策略

-   启用了行级安全策略 (RLS)
-   用户只能访问自己的偏好设置
-   自动关联到认证用户

## 🔧 功能特性

### 数据同步

-   **自动迁移**: 首次登录时自动将 localStorage 数据迁移到云端
-   **实时同步**: 用户修改时间选择时自动保存到云端
-   **离线支持**: 未登录时使用 localStorage 存储
-   **备份机制**: 云端数据同时备份到 localStorage

### 用户体验

-   **同步状态显示**: 实时显示数据同步状态
-   **错误处理**: 网络错误时优雅降级到本地存储
-   **加载状态**: 数据加载时显示加载动画

## 🛠️ 开发调试

### 查看用户数据

在 Supabase 仪表板的 "Table Editor" 中可以查看 `user_preferences` 表的数据。

### 测试认证流程

1. 注册新用户
2. 登录后修改时间选择
3. 在数据库中确认数据已保存
4. 登出后重新登录，确认数据已恢复

### 常见问题

**Q: 提示 "Invalid URL" 错误**
A: 检查 `.env` 文件中的 `VITE_SUPABASE_URL` 是否正确配置

**Q: 认证失败**
A: 检查 `VITE_SUPABASE_ANON_KEY` 是否正确，确保在 Supabase 项目设置中配置了正确的 Site URL

**Q: 数据无法保存**
A: 确保已执行 `supabase-schema.sql` 脚本创建了必要的数据库表

## 📝 注意事项

1. **环境变量**: 不要将真实的 Supabase 密钥提交到版本控制系统
2. **安全性**: anon key 是公开的，真正的安全性由 RLS 策略保证
3. **备份**: 建议定期备份 Supabase 项目数据
4. **限制**: Supabase 免费计划有一定的使用限制，请根据需要升级

## 🎉 完成

配置完成后，您的天气应用将具备：

-   ✅ 用户注册和登录功能
-   ✅ 个性化时间选择云端存储
-   ✅ 数据自动同步和备份
-   ✅ 离线模式支持
-   ✅ 安全的用户数据隔离

现在您可以享受个性化的天气预报体验了！🌤️
