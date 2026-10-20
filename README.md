# 许君山个人简历

使用 Next.js 构建的双语个人简历与工程作品集。

支持中英文持久化切换、响应式布局、深色模式，以及悬停展示的飞书二维码联系方式。

## 在线访问

- <https://xj3.tech>

## 内容与搜索维护

`data/resume-content.mjs` 是页面、身份描述和站内搜索共用的内容来源。
修改教育经历、项目或动态时更新此文件，页面和中英文搜索会一起生效。
`lib/resume-search.mjs` 提供 API 与静态页面共用的关键词检索。

语义检索仍可通过 `npm run build:index` 和服务端 `ARK_API_KEY` 启用；
构建脚本从同一份当前内容生成向量。只有文案和维度都匹配的向量才会被使用，
文案修改后失效的向量会自动跳过，关键词检索继续工作。
生产环境可在单次部署时设置构建变量 `REBUILD_RESUME_INDEX=1`，
利用已有服务端密钥重建当前向量；普通构建不调用模型服务。
`data/resume_knowledge.csv` 与 `data/resume_client.json` 是旧版资料，站内搜索不再读取它们。

验证：`npm test`、`npm run lint`、`npm run build`。

