# Academic Homepage

一个简洁的学术个人主页：纯静态 HTML/CSS/JS，无需构建，支持深色模式和手机端。

```
homepage/
├── index.html    # 页面骨架（一般不用改）
├── style.css     # 样式（想改字体/颜色/间距时改这里）
├── main.js       # 渲染逻辑（一般不用改）
├── data.js       # ★ 你的所有内容都在这里填写
└── assets/       # 放头像、CV PDF、论文缩略图
```

## 填写内容

只需要编辑 **`data.js`**，里面每一块都有注释：

| 字段 | 内容 |
| --- | --- |
| `meta` | 网页标题、主题色 `accent`、最后更新时间、各 section 的顺序 |
| `profile` | 姓名、中文名、职位、单位、头像、社交链接；`authorNames` 里的名字会在作者列表中加粗 |
| `about` | 个人简介段落、研究方向标签、顶部提示（如 “Looking for internships”） |
| `news` | 动态，超过 `newsLimit` 条会折叠 |
| `publications` | 论文；`selected: true` 会出现在 “Selected” 标签页，可加 `award`、`image` 缩略图、`bibtex` 和任意链接 |
| `cv` | 简历，由若干小节组成（Education / Experience / Awards / Teaching / Service …），可随意增删 |
| `talks` | 报告 |
| `extraSections` | 任意自定义板块（Misc、Blog、Students…），每个会自动加入导航栏 |

小提示：

- 带 `(HTML)` 注释的字段可以写 `<a href="...">`、`<b>`、`<em>` 等标签。
- 字段留空 `""` 或 `[]` 即隐藏；整块没内容的 section 不会显示。
- 共同一作：在作者名后加 `*`，如 `"Your Name*"`，会显示为上标。
- 头像放到 `assets/avatar.jpg`（建议正方形，≥ 400px）；没有头像时显示姓名首字母。
- CV PDF 放到 `assets/cv.pdf`。
- 论文缩略图：`image: "assets/paper1.png"`，建议 16:10。

## 更新 PDF 简历

LaTeX 源文件在 `cv/cv.tex`（论文列表在 `cv/pub.bib`）。修改后重新编译并覆盖网站上的 PDF：

```bash
cd cv && tectonic cv.tex && cp cv.pdf ../assets/cv.pdf
```

网页上的 CV 部分（`data.js` 里的 `cv`）需要手动同步。

## 本地预览

直接双击 `index.html` 即可打开。或者起一个本地服务器：

```bash
python3 -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 部署到 GitHub Pages

1. 新建仓库 `<你的用户名>.github.io`。
2. 把这个文件夹里的文件推上去。
3. 仓库 Settings → Pages → Source 选 `main` 分支根目录。
4. 几分钟后访问 `https://<你的用户名>.github.io`。

同样适用于学校个人主页空间（把文件上传到 `public_html` 等目录即可）。
