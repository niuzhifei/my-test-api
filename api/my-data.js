// Vercel原生Serverless函数格式，无需Express依赖
module.exports = (req, res) => {
  // 允许跨域
  res.setHeader('Access-Control-Allow-Origin', '*');
  // 返回JSON数据
  res.status(200).json({ datas: 1 });
};