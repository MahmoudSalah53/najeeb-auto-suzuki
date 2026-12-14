import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_HOSTS = new Set([
  "www.suzukinajeebauto.com",
  "suzukinajeebauto.com",
  "api.admin-panel.nhcholding.com",
  "najeebapi.suzukinajeebauto.com",
  "nhcrm.cloud",
]);

async function handleProxy(request: Request): Promise<Response> {
  const reqUrl = new URL(request.url);
  const rawTarget = reqUrl.searchParams.get("url");

  if (!rawTarget) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  let targetUrl: URL;
  try {
    targetUrl = new URL(rawTarget);
  } catch {
    return NextResponse.json({ error: "Invalid url parameter" }, { status: 400 });
  }

  if (!ALLOWED_HOSTS.has(targetUrl.hostname)) {
    return NextResponse.json({ error: "Host not allowed" }, { status: 403 });
  }

  const method = request.method.toUpperCase();
  const hasBody = method !== "GET" && method !== "HEAD";
  const bodyBuffer = hasBody ? await request.arrayBuffer() : undefined;

  const headers: Record<string, string> = {
    Origin: "https://www.suzukinajeebauto.com",
    Referer: "https://www.suzukinajeebauto.com/",
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    Accept: request.headers.get("accept") || "application/json, text/plain, */*",
  };

  for (const h of ["content-type", "authorization", "accept-language"]) {
    const val = request.headers.get(h);
    if (val) headers[h] = val;
  }

  try {
    const upstreamRes = await fetch(targetUrl.toString(), {
      method,
      headers,
      body: bodyBuffer && bodyBuffer.byteLength > 0 ? bodyBuffer : undefined,
      cache: "no-store",
    });

    const resBody = await upstreamRes.arrayBuffer();
    const resHeaders = new Headers({
      "Content-Type":
        upstreamRes.headers.get("content-type") || "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    });

    return new NextResponse(resBody, {
      status: upstreamRes.status,
      headers: resHeaders,
    });
  } catch (error) {
    console.error("[Suzuki Upstream Proxy] Error:", targetUrl.toString(), error);
    return NextResponse.json({ error: "Upstream request failed" }, { status: 502 });
  }
}

export const GET = handleProxy;
export const POST = handleProxy;
export const PUT = handleProxy;
export const DELETE = handleProxy;
export const PATCH = handleProxy;

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}
