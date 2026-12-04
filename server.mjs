import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("./dist/", import.meta.url)));
const port = Number(process.argv[2] ?? 4182);
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".wasm": "application/wasm"
};

function mediaRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= size) return null;
  return { start, end };
}

function sendStatus(response, status, headers = {}) {
  response.writeHead(status, headers);
  response.end();
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    sendStatus(response, 405, { Allow: "GET, HEAD" });
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    sendStatus(response, 400);
    return;
  }

  const target = resolve(root, "." + pathname);
  if ((target !== root && !target.startsWith(root + sep)) || pathname.includes("\0")) {
    sendStatus(response, 404);
    return;
  }

  let file = target;
  let details = await stat(file).catch(() => null);
  if (!details?.isFile() && !extname(pathname)) {
    file = resolve(root, "index.html");
    details = await stat(file).catch(() => null);
  }
  if (!details?.isFile()) {
    sendStatus(response, 404);
    return;
  }

  const headers = {
    "Content-Type": types[extname(file).toLowerCase()] ?? "application/octet-stream",
    "Content-Length": details.size,
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  };
  const requestedRange = request.headers.range;
  const range = requestedRange ? mediaRange(requestedRange, details.size) : null;
  if (requestedRange && !range) {
    sendStatus(response, 416, { "Content-Range": "bytes */" + details.size });
    return;
  }
  if (range) {
    headers["Content-Range"] = `bytes ${range.start}-${range.end}/${details.size}`;
    headers["Content-Length"] = range.end - range.start + 1;
  }
  response.writeHead(range ? 206 : 200, headers);
  if (request.method === "HEAD") {
    response.end();
    return;
  }

  const stream = createReadStream(file, range ?? {});
  stream.on("error", () => response.destroy());
  response.on("close", () => stream.destroy());
  stream.pipe(response);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Template preview: http://127.0.0.1:${server.address().port}/?view=cabin`);
});
