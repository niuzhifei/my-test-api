const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

// 允许所有跨域请求
app.use(cors());

// 自定义接口1：返回数字1
app.get('/my-data', (req, res) => {
  res.json({ datas: 1 });
});

// 自定义接口2：模仿todos接口
app.get('/todos/1', (req, res) => {
  res.json({
    id: 1,
    title: '学习Vue+Axios',
    completed: false
  });
});

// 关键修改：适配Vercel的Serverless环境
if (process.env.VERCEL) {
  // 部署到Vercel时，导出app实例供Vercel调用
  module.exports = app;
} else {
  // 本地运行时，正常启动服务
  app.listen(port, () => {
    console.log(`本地服务启动：http://localhost:${port}`);
  });
}