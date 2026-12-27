# ROLL 35MM

手机旅行拍照助手。静态 HTML、CSS、JavaScript，无需构建。
本地运行 `python3 -m http.server 4190`，访问 http://localhost:4190/ 。

在 GitHub Pages 设置中选择 main 分支根目录部署，先验证默认地址，再绑定 view.88studio.tech。绑定后添加主机记录 view，类型 CNAME，值 melody270.github.io。待证书签发后启用 HTTPS。

照片只在当前标签页内预览，不上传。收藏和拍摄清单保存在当前浏览器。语音通过设备浏览器朗读。原有样片来自项目设计稿，frames 目录包含 36 张方幅和 18 张电影远景 AI 样片，1 至 6 人各 9 张。wide.js 保存每张远景的站位坐标、动作、摄影建议和三条语音口令。景别分为近景、中景、全身、远景，缺少匹配照片时用场景示意和站位图。未接入人像生成服务。字体使用 Outfit 与 Noto Sans SC 子集，授权见 LICENSE 文件。

frames/a 存放 14 个地点 × 6 种人数 × 30 张全身参考图。album.js 按原始组号与补拍记录生成指导，新增组须保留现有顺序，避免收藏编号改变。
