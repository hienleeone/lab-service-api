// Standalone HTTP entrypoint for Node PaaS hosts (e.g., Render Free)
if (!process.env.LAB_CLOUD_SERVER) {
  process.env.LAB_CLOUD_SERVER = "1";
}

const http = require("node:http");
const mod = require("./api/index.js");
const handler = typeof mod === "function" ? mod : mod.default;

if (typeof handler !== "function") {
  throw new Error("Invalid api/index.js export: expected HTTP request handler function");
}

const port = Number(process.env.PORT) || 3000;
const server = http.createServer((req, res) => {
  Promise.resolve(handler(req, res)).catch((err) => {
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, error: err?.message || "Internal Server Error" }));
    } else {
      res.end();
    }
  });
});

server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;

server.listen(port, "0.0.0.0", () => {
  console.log(`LAB Service API Gateway listening on 0.0.0.0:${port}`);
});

const shutdown = () => {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 5000).unref();
};
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
