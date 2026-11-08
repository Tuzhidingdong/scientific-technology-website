# Cloudflare Pages deployment / Cloudflare Pages 部署说明

This project is a static Astro site. It does not need a Cloudflare Worker adapter, database, or server process for the current V1.

当前网站是 Astro 静态站点。V1 不需要 Cloudflare Worker 适配器、数据库或常驻服务器。

## 1. Connect the GitHub repository / 连接 GitHub 仓库

1. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Open **Workers & Pages**.
3. Select **Create application** → **Pages** → **Connect to Git**.
4. Authorise Cloudflare Pages to access GitHub.
5. When GitHub asks which repositories Cloudflare can access, grant access to **only** `Tuzhidingdong/scientific-technology-website` where possible.
6. Select that repository and begin setup.

1. 登录 [Cloudflare 控制台](https://dash.cloudflare.com/)。
2. 进入 **Workers & Pages**。
3. 选择 **Create application** → **Pages** → **Connect to Git**。
4. 授权 Cloudflare Pages 连接 GitHub。
5. GitHub 询问仓库访问范围时，尽量只授权 `Tuzhidingdong/scientific-technology-website`，不必开放全部仓库。
6. 选择该仓库并进入部署设置。

## 2. Build settings / 构建设置

Use these exact values:

| Field | Value |
|---|---|
| Project name | `aequo` (if available; otherwise choose a short Aequo-based name) |
| Production branch | `main` |
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |

Cloudflare Pages currently documents the Astro build command as `npm run build` and output directory as `dist`.

Cloudflare 当前官方 Astro 部署指南使用 `npm run build` 和 `dist` 作为构建命令与输出目录。

## 3. Environment variables / 环境变量

In **Settings → Environment variables**, set the following for **Production** and **Preview** environments as appropriate:

| Variable | Value |
|---|---|
| `NODE_VERSION` | `22.23.4` |
| `SITE_URL` | Leave unset until the canonical public URL is confirmed |

After the first successful deployment, Cloudflare will assign a `*.pages.dev` URL. Decide whether the custom domain or the Pages subdomain will be canonical. Then set `SITE_URL` to that exact HTTPS origin, for example `https://aequo.example`, and redeploy.

在 **Settings → Environment variables** 中，为生产及预览环境按需设置：

| 变量 | 值 |
|---|---|
| `NODE_VERSION` | `22.23.4` |
| `SITE_URL` | 正式访问地址确认之前先留空 |

首次部署成功后，Cloudflare 会分配一个 `*.pages.dev` 地址。确定最终使用自定义域名还是 Pages 子域名作为 canonical 地址后，再将 `SITE_URL` 设置为准确的 HTTPS 根地址，并重新部署。

Do not enter a guessed domain. An incorrect `SITE_URL` would create incorrect canonical links and sitemap URLs.

不要填写猜测的域名，否则可能生成错误的 canonical 地址与 sitemap 链接。

## 4. Deploy and verify / 部署与检查

1. Select **Save and Deploy**.
2. Wait for the first deployment result in Cloudflare Pages.
3. Open the assigned `pages.dev` URL.
4. Verify:
   - English home: `/`
   - Chinese home: `/zh/`
   - Product list: `/products/` and `/zh/products/`
   - Product detail routes work in both languages.
   - Navigation, language switching, mobile layout, and footer links.
5. After the canonical domain is configured, verify `/sitemap.xml` and `/robots.txt`.

1. 点击 **Save and Deploy**。
2. 在 Cloudflare Pages 查看首次部署结果。
3. 打开分配的 `pages.dev` 地址。
4. 检查英文首页、中文首页、中英文产品列表及商品详情、导航、语言切换、手机布局和页脚。
5. 正式域名确定并重新部署后，检查 `/sitemap.xml` 和 `/robots.txt`。

## 5. Custom domain / 绑定正式域名

In the Pages project, open **Custom domains** → **Set up a custom domain**, then follow the DNS instructions Cloudflare displays for the chosen domain.

在 Pages 项目中进入 **Custom domains** → **Set up a custom domain**，然后按照 Cloudflare 为所选域名提供的 DNS 指引操作。

Do not change nameservers or existing DNS records until the current domain's email and other services have been checked. If the domain already hosts email or other services, preserve those records.

如果域名已经用于邮箱或其他服务，先检查并保留现有 DNS 记录，不要未经检查就修改 Nameserver 或覆盖记录。

## Current blocker / 当前需要账户持有人操作的步骤

The repository and production build are ready. The remaining deployment action requires signing in to the user's Cloudflare account and authorising the GitHub repository connection. No Cloudflare account credentials or API tokens should be pasted into chat.

仓库和生产构建已经准备好。剩余部署步骤需要账户持有人登录 Cloudflare 并授权连接 GitHub 仓库。不要把 Cloudflare 密码或 API Token 粘贴到聊天中。
