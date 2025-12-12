import passwordHash from 'password-hash'
import { getUser } from '@/app/api/user'
import NextAuth from 'next-auth'
import { authConfig } from '@/app/auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import GoogleProvider from "next-auth/providers/google"
import 'next-auth/jwt'

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);
        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          const user = await getUser(email)
          if (user && !('message' in user) && user.password) {
            const passwordsMatch = passwordHash.verify(password, user.password)
            if (passwordsMatch) {
              return user;
            }
          } else {
            return null;
          }
        }

        console.log('Invalid credentials');
        return null;
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET
    }),
  ],
});

declare module "next-auth" {
  interface Session {
    accessToken?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string
  }
}