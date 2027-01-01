
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.url === "/" || req.url === "/health") {
    res.writeHead(200);

    res.end(JSON.stringify({
      success: true,
      project: "Ahmadullah Weather",
      status: "ONLINE",
      server: "Node.js",
      message: "Hosting is working successfully!",
      time: new Date().toISOString()
    }, null, 2));

    return;
  }

  if (req.url === "/test") {
    res.writeHead(200);

    res.end(JSON.stringify({
      success: true,
      message: "API test successful",
      hosting: "ACTIVE"
    }, null, 2));

    return;
  }

  res.writeHead(404);

  res.end(JSON.stringify({
    success: false,
    message: "Route not found"
  }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("================================");
  console.log(" Ahmadullah Weather Test Server");
  console.log("================================");
  console.log(`Server running on port ${PORT}`);
});
