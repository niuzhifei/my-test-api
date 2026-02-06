const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// 允许所有跨域请求
app.use(cors());

// 自定义接口1：返回数字1（对应你要的效果）
app.get('/my-data', (req, res) => {
  res.json({ datas: 1 });
});

// 自定义接口2：模仿jsonplaceholder的todos接口
app.get('/todos/1', (req, res) => {
  res.json({
    id: 1,
    title: '学习Vue+Axios',
    completed: false
  });
});

// 启动服务
app.listen(port, () => {
  console.log(`测试接口服务启动：http://localhost:${port}`);
});