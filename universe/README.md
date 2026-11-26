# Mimoon · 个人宇宙

三维星系与行星作品展示，包含 29 个活动网页和 44 件虚拟装扮。

在线访问：https://rito-source.github.io/Ritos-work-site/universe/

- 鼠标悬停显示名称，点击 Mimoon 进入行星。
- 行星内拖动旋转，滚轮或双指捏合缩放，点击作品查看详情。
- 虚拟装扮分为头像框、座位框和座驾。

## 本地预览

从仓库根目录运行 `python3 -m http.server 8782`，打开 `http://127.0.0.1:8782/universe/`。

## 修改与发布

编辑 `planets-data.js`、`universe.js` 或 `orbit-scene.js` 后，在本目录运行 `node build-shell.mjs` 更新 `app-shell.js`。直接提交本目录到仓库的 main 分支即可由 GitHub Pages 发布，无需安装依赖。

原作品集保留在仓库根目录。
