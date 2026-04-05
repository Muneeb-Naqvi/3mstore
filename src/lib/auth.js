// lib/auth.js

import NextAuth from 'next-auth';
import { getServerSession } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { connectDB } from './mongodb';
import User from '@/models/User';
import bcryptjs from 'bcryptjs';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),

    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please provide email and password');
        }

        const dbConnection = await connectDB();

        if (!dbConnection) {
          throw new Error('Database connection failed. Please try again later.');
        }

        const user = await User.findOne({ email: credentials.email }).select('+password');

        if (!user) {
          throw new Error('No user found with this email');
        }

        const isPasswordValid = await bcryptjs.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error('Invalid password');
        }

        // Return user object for JWT
        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          image: user.image || null,
        };
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      try {
        const dbConnection = await connectDB();

        if (!dbConnection) {
          console.error('Database connection failed during sign in');
          return false;
        }

        if (account?.provider === 'google') {
          const existingUser = await User.findOne({ email: user.email });

          if (!existingUser) {
            await User.create({
              name: user.name,
              email: user.email,
              image: user.image,
              provider: 'google',
              isVerified: true,
            });
          }
        }

        return true;
      } catch (error) {
        console.error('SignIn error:', error);
        return false; // This will redirect to error page
      }
    },

    async jwt({ token, user, account }) {
      // Add user info to token when signing in
      if (user) {
        token.id = user.id;
        token.email = user.email;
      }

      // Store provider info
      if (account?.provider === 'google') {
        token.provider = 'google';
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.email = token.email;
        // Optional: you can also add provider if needed
        // session.user.provider = token.provider;
      }
      return session;
    },
  },

  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },

  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

// Export auth function for server-side session access
export const auth = () => getServerSession(authOptions);

export { handler as GET, handler as POST };
