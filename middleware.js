import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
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

export const config = { matcher: ["/CreateUser"] };
