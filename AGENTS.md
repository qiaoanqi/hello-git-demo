# AGENTS.md — Codex 项目指南

## 项目概述
这是一个静态网页练习项目，用于学习 Git 版本控制和 Codex 协作工作流。

## 技术栈
- 纯 HTML / CSS / JavaScript（无框架，无构建工具）
- 用浏览器直接打开 index.html 即可预览

## 代码规范

### 文件命名
- 小写英文，单词用连字符：`index.html`, `style.css`, `app.js`
- 分支命名：`feature/xxx`, `fix/xxx`, `docs/xxx`

### 提交规范
使用 Conventional Commits 格式（中文描述）：
```
feat: 添加深色模式切换
fix: 修复按钮点击无响应
docs: 更新 README 安装说明
style: 调整页面边距
refactor: 重构主题切换逻辑
```

### CSS 约定
- 不使用 !important
- 新样式追加到文件末尾
- 颜色使用十六进制

### JavaScript 约定
- 用 const / let，不用 var
- 事件监听统一用 addEventListener
- 所有脚本包裹在 DOMContentLoaded 里

### HTML 约定
- 语义化标签优先（button 不用 div + onclick）
- class 命名用 BEM 风格：`.theme-toggle` 而非 `.tt`

## 常用 Git 命令备忘
| 操作 | 命令 |
|------|------|
| 查看状态 | `git status` |
| 查看历史 | `git log --oneline --graph --all` |
| 创建分支 | `git checkout -b feature/xxx` |
| 合并分支 | `git merge feature/xxx --no-ff` |
| 撤销提交 | `git reset --soft HEAD~1` |

## Codex 协作提示
- 修改代码前先运行 `git status` 确认当前状态
- 提交时自动生成 Conventional Commits 格式的中文提交信息
- 合并前检查是否在正确的分支上
