import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { config } from "./config"

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Demo authentication - in a real app, you'd verify against a database
        // For demo purposes, we'll accept any email/password combination
        // You can also add specific demo accounts here
        if (credentials.email === "demo@beonepercent.com" && credentials.password === "demo123") {
          return {
            id: "1",
            name: "Demo User",
            email: "demo@beonepercent.com",
            image: null,
          }
        }

        // Accept any email/password for demo purposes
        const email = credentials.email as string
        return {
          id: "demo-" + Date.now(),
          name: email.split("@")[0],
          email: email,
          image: null,
        }
      }
    })
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.name = user.name
        token.email = user.email
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
        session.user.name = token.name as string
        session.user.email = token.email as string
      }
      return session
    },
  },
}) 