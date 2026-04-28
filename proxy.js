import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

const authProxy = withAuth(
  function proxy(req) {
    if (
      req.nextUrl.pathname.startsWith("/CreateUser") &&
      req.nextauth?.token?.role !== "Admin"
    ) {
      return NextResponse.redirect(new URL("/Denied", req.url));
    }
  },
  {
    callbacks: {
      authorized({ token }) {
        return !!token;
      },
    },
  },
);

export default authProxy;
export function proxy(req) {
  return authProxy(req);
}

export const config = { matcher: ["/CreateUser"] };

