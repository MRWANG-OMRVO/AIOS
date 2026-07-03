import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderRoute } from "./app.mjs";
import { siteConfig } from "../config/site.config.mjs";

const staticTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"]
]);

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);

  if (
    url.pathname.startsWith("/styles/") ||
    url.pathname.startsWith("/components/") ||
    url.pathname.startsWith("/public/")
  ) {
    const staticPath = path.join(process.cwd(), url.pathname.slice(1));
    const extension = path.extname(staticPath);

    try {
      const file = await readFile(staticPath);
      response.writeHead(200, {
        "content-type": staticTypes.get(extension) ?? "application/octet-stream",
        "cache-control": "no-store"
      });
      response.end(file);
      return;
    } catch {
      response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      response.end("");
      return;
    }
  }

  const result = await renderRoute(url.pathname);

  response.writeHead(result.status, {
    "content-type": "text/html; charset=utf-8",
    "cache-control": "no-store"
  });
  response.end(result.html);
});

server.listen(siteConfig.port, siteConfig.host, () => {
  console.log(`Official Website bootstrap running at http://${siteConfig.host}:${siteConfig.port}`);
});
