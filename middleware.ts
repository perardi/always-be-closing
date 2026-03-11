import { next } from "@vercel/functions";

export default function middleware(request: Request) {
  const authHeader = request.headers.get("authorization");

  const expectedUser = process.env.BASIC_AUTH_USER;
  const expectedPass = process.env.BASIC_AUTH_PASS;

  // Skip auth if env vars aren't set (local dev)
  if (!expectedUser || !expectedPass) {
    return next();
  }

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(" ");

    if (scheme === "Basic" && encoded) {
      const decoded = atob(encoded);
      const [user, pass] = decoded.split(":");

      if (user === expectedUser && pass === expectedPass) {
        return next();
      }
    }
  }

  return new Response("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Protected Area"',
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon\\.ico|assets/).*)"],
};
