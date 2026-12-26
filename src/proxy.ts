import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function rewriteInternal(pathname: string) {
  const port = process.env.PORT || "3070";
  return NextResponse.rewrite(new URL(pathname, `http://127.0.0.1:${port}`));
}

export function proxy(request: NextRequest) {
  const host = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    ""
  ).toLowerCase();

  if (host.startsWith("clothes.")) {
    return rewriteInternal("/stores/demo/fashion");
  }
  if (host.startsWith("perfume.")) {
    return rewriteInternal("/stores/demo/perfumes");
  }
  if (host.startsWith("tech.")) {
    return rewriteInternal("/stores/demo/electronics");
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
