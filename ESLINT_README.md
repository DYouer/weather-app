# ESLint 配置说明

## 已安装的 ESLint 插件

-   `eslint`: ESLint 核心包
-   `eslint-plugin-react`: React 相关规则
-   `eslint-plugin-react-hooks`: React Hooks 规则
-   `eslint-plugin-jsx-a11y`: 可访问性规则
-   `eslint-plugin-import`: 导入规则
-   `@eslint/js`: ESLint v9 JavaScript 配置

## 可用的 npm 脚本

```bash
# 检查代码规范
npm run lint

# 自动修复可修复的问题
npm run lint:fix
```

## 配置文件

-   `eslint.config.js`: ESLint v9 配置文件
-   使用 ES 模块格式
-   包含 React、JSX、可访问性和导入规则

## 主要规则

-   使用 ES6+语法
-   React Hooks 规则检查
-   可访问性检查
-   导入/导出规范
-   未使用变量警告
-   console 语句警告

## 忽略的文件

-   `node_modules/`
-   `dist/`
-   `build/`
-   `*.min.js`
-   `*.bundle.js`
-   `coverage/`
-   `.env*`文件

## 当前状态

✅ ESLint 配置完成，所有代码检查通过！

项目已成功配置 ESLint，包括：

-   React 和 JSX 规则检查
-   React Hooks 规则检查
-   可访问性检查
-   导入/导出规范
-   代码风格检查

可以使用 `npm run lint` 检查代码规范，使用 `npm run lint:fix` 自动修复问题。
