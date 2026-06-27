import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import getOrCreateDB from "./models/server/dbSetup";
import getOrCreateStorage from "./models/server/storageSetup";

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  await Promise.all([getOrCreateDB(), getOrCreateStorage()]);
  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  runtime: "nodejs",
  /* match all request paths except for the ones that start with:
  - api
  - _next (internal Next.js resources/HMR sockets)
  - static files containing a dot (e.g. vercel.svg, logo.png)
  - favicon.ico
  */
  matcher: ["/((?!api|_next|.*\\..*|favicon.ico).*)"],
};
