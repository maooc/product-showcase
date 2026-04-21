# 产品展示中心

## 项目介绍

产品展示中心，全方位展示产品外观、结构和特性。

## 功能特点

- 产品模型展示
- 360度旋转查看
- 材质与纹理展示
- 产品部件拆解动画
- 热点标注功能

## 技术栈

- [Three.js](https://threejs.org/) - 图形库
- [Vite](https://vitejs.dev/) - 构建工具
- HTML5 + CSS3 + ES6+

## 安装与运行

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
├── index.html      # HTML 入口
├── main.js         # 主逻辑
├── style.css       # 样式文件
├── package.json    # 项目配置
├── Dockerfile      # Docker 部署配置
└── README.md       # 项目说明
```

## Docker 部署

```bash
# 构建镜像
docker build -t product-showcase .

# 运行容器
docker run -d -p 8080:80 product-showcase
```

## 交互操作

- 鼠标悬停：显示产品热点信息
- 点击热点：查看部件详情
- 拖拽：旋转产品
- 滚轮：缩放视图

## 许可证

MIT
