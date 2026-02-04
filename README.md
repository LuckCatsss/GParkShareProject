# GPark Share Prototype

## 项目结构

```
src/
  components/   # 通用 UI 组件、hooks
  pages/        # 路由页面
  mock/         # mock 数据
  styles/       # Tailwind 入口样式
  utils/        # 分享链接、格式化工具
```

## 启动方式

```bash
npm install
npm run dev
```

访问示例：
- `/content/content-1`
- `/share/select?channel=inside_friend&contentId=content-1`
- `/s/share-content-1?contentId=content-1&sharerId=u-100&channel=external`
