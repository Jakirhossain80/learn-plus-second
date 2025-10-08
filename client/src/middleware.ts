// src/middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Match protected sections
const isStudentRoute = createRouteMatcher(["/user/(.*)"]);
const isTeacherRoute = createRouteMatcher(["/teacher/(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  const { userId, sessionClaims, redirectToSignIn } = await auth();

  // 1) Require auth for these sections
  if ((isStudentRoute(req) || isTeacherRoute(req)) && !userId) {
    return redirectToSignIn({ returnBackUrl: req.url });
  }

  // 2) If signed in, read role safely (JWT custom claims preferred),
  //    then fall back to publicMetadata if you sync it there.
  type Role = "student" | "teacher";
  const claims = (sessionClaims as any) ?? {};
  const metadata = claims.metadata ?? claims.publicMetadata ?? {};
  const userRole: Role =
    (metadata.userType as Role) ??
    (claims.userType as Role) ??
    "student"; // default if not set

  // 3) Role-based gating
  if (isStudentRoute(req) && userRole !== "student") {
    return NextResponse.redirect(new URL("/teacher/courses", req.url));
  }
  if (isTeacherRoute(req) && userRole !== "teacher") {
    return NextResponse.redirect(new URL("/user/courses", req.url));
  }

  // 4) Continue
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API and tRPC routes
    "/(api|trpc)(.*)",
  ],
};
