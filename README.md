# ROLL 35MM

手机旅行拍照助手。静态 HTML、CSS、JavaScript，无需构建。
本地运行 `python3 -m http.server 4190`，访问 http://localhost:4190/ 。

在 GitHub Pages 设置中选择 main 分支根目录部署，先验证默认地址，再绑定 view.88studio.tech。绑定后添加主机记录 view，类型 CNAME，值 melody270.github.io。待证书签发后启用 HTTPS。

照片只在当前标签页内预览，不上传。收藏和拍摄清单保存在当前浏览器。语音通过设备浏览器朗读。原有样片来自项目设计稿，frames 目录为新增的 36 张 AI 生成拍摄参考图，1 至 6 人各 6 张，缺少匹配照片时用场景示意和站位图。未接入人像生成服务。字体使用 Outfit 与 Noto Sans SC 子集，授权见 LICENSE 文件。
