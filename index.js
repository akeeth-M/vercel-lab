module.exports = (req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.end(`<h1>Hello Vercel CI/CD 🚀</h1>`);
};
