# FunSpaceGame.github.io

## 维护 FunSpace 官网

首页、`fun/` 工作室页与各款游戏详情页使用静态 HTML。更新游戏清单和文案时编辑 [games.mjs](_site-src/games.mjs)，公共布局在 [build.mjs](_site-src/build.mjs)。游戏排列顺序跟随清单，`fresh` 控制新品角标。仅填写已经确认上线的平台包名或 App Store ID。

新游戏的图片放在 `<slug>/assets/`，包括正方形图标 `cover.webp` 和默认的 `screen-1.webp` 至 `screen-4.webp`。如有不同的文件名、数量或图片说明，使用 `shots` 列表。保留已发布页面的目录名和旧链接。

在仓库根目录执行以下命令，无需安装 npm 依赖。

```sh
node _site-src/build.mjs
node _site-src/build.mjs --check
python3 -m http.server 8000 --bind 127.0.0.1
```

用浏览器打开 [本地预览](http://127.0.0.1:8000/)。检查首页分类、详情页截图与商店按钮，并将生成的 HTML 和源文件一同提交。GitHub Pages 直接托管生成好的页面。

隐私政策、条款和订阅页单独维护，共用 `assets/reading.css`。气球游戏分享页保留了应用深链及商店跳转。
