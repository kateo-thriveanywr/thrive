// Resource: https://clerk.com/docs/nextjs/middleware#auth-middleware
// Copy the middleware code as it is from the above resource
import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  // An array of public routes that don't require authentication.
  publicRoutes: [
    "/api/webhook/clerk",
    "/api/webhook/stripe",
    "/api/cookie",
    "/api/email",
    "/",
    "/search",
    "/directory",
    "/education",
    "/about",
    "/podcast",
    "/podcast/guest-app",
    "/products",
    "/provider",
    "/provider/:id",
  ],

  // An array of routes to be ignored by the authentication middleware.
  ignoredRoutes: ["/api/webhook/clerk", "/api/webhook/stripe", "/api/cookie", "/api/email"],
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
