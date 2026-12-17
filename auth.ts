import NextAuth from "next-auth"
import Google from "next-auth/providers/google"

// The only account that can ever sign in or use /admin
const ADMIN = "khanalmanish984@gmail.com"
const isOwner = (email?: string | null) => email?.toLowerCase() === ADMIN

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 }, // you are signed out after 8 hours
  providers: [Google({ clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET })],
  callbacks: {
    signIn: ({ user, profile }) => isOwner(user.email) && profile?.email_verified !== false,
  },
})
export const isAdmin = async () => isOwner((await auth())?.user?.email)