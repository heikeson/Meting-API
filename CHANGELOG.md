# Changelog

> 本文件只在发布版本（`chore(release)` 提交）时更新，非发版一律禁止修改。不设 `## [Unreleased]` 区块。格式遵循 Keep a Changelog 1.1.0，日期使用 ISO 8601。

## [2.0.1] - 2026-12-14

本版修复 tag 发布时 arm64 镜像构建在 QEMU 仿真下执行 `npm ci` 卡住的问题，并为构建任务设置超时。部署者只需把镜像版本改为 `v2.0.1` 并重新拉取，无配置与数据结构变更。

### 修复 Fixed

- **arm64 构建卡住**：builder 阶段改为 `--platform=$BUILDPLATFORM`，`npm ci` 改在原生构建平台执行，避免 arm64 在 QEMU 仿真下触发 `Illegal instruction` 后既失败又挂起；构建 job 增加 15 分钟超时上限。

### 升级与使用 Upgrading & Usage

- **镜像**：版本由 `v2.0.0` 变更为 `v2.0.1`，`docker-compose.yml` 与 README 已同步，请重新拉取镜像。
- **回滚**：将镜像版本改回 `v2.0.0` 即可，无配置与数据结构变更。

### 完整变更 Full Changelog

**Full Changelog**: [v2.0.0...v2.0.1](../../compare/v2.0.0...v2.0.1)

---

## [2.0.0] - 2026-12-14

本版修复了反向代理子路径部署下管理后台无法登录的问题，升级了运行时与依赖以消除已知漏洞，并将镜像发布收敛为仅 tag 触发。部署者需按「升级与使用」更新 Node、镜像地址与后台访问方式。

### 变更 Changed

- **Node 版本要求提升**：运行环境最低要求由 Node 18 提升到 Node 22.12（与测试依赖要求对齐）；Docker 镜像基础由 `node:23` 改为 LTS 的 `node:22-alpine`。
- **依赖升级**：`@hono/node-server` 升至 2.1.11、`nanoid` 升至 6.0.2、`esbuild` 升至 0.28.2、`vitest` 升至 5.1.2，消除全部 moderate/high/critical 审计告警。
- **镜像发布策略**：工作流改为仅推送 `v*` tag 时构建并发布镜像，不再对 main 分支和手动触发发布，也不再生成 `latest` 与 `sha` 标签，仅保留语义化版本标签。
- **测试入口调整**：`npm test` 改为显式调用 `node.exe` 并启用 Vitest globals 模式，规避 Windows `PATHEXT` 含 `.JS` 时把命令误解析为根目录 `node.js` 的问题。

### 修复 Fixed

- **反代登录路径**：管理后台前端请求不再写死根路径，改为按反代子路径前缀拼接；前缀优先取 `X-Forwarded-Prefix`、`X-Forwarded-Host`、`X-Forwarded-Url`，缺失时按当前地址推断。反代到 `/meting/` 等子路径时登录请求可正确到达后端。
- **测试命令误触发编辑器**：修正 npm 脚本首词 `node` 在 Windows 被解析为项目根 `node.js` 并用编辑器打开的问题。

### 升级与使用 Upgrading & Usage

- **环境**：Node.js 需升级到 22.12.0 及以上。
- **镜像**：地址已从 `ghcr.io/mikus-loli/meting-api` 变更为 `ghcr.io/heikeson/meting-api`，版本为 `v2.0.0`；`docker-compose.yml` 与 README 已同步，请重新拉取镜像。
- **回滚**：回滚到 1.x 前需先恢复升级前的数据备份，并将镜像地址与版本改回旧值。

---
