import { auth } from "@/lib/auth"

export default auth((req) => {
  const isLoggedIn = !!req.auth
  
  if (req.nextUrl.pathname.startsWith("/courses")) {
    if (!isLoggedIn) {
      return Response.redirect(new URL("/login", req.nextUrl))
    }
  }
})

export const config = {
  matcher: ["/courses"]
} 