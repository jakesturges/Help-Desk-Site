import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/app/(models)/Users";
import bcrypt from "bcryptjs";

export const options = {
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "Enter your email",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Enter your password",
        },
      },
      async authorize(credentials) {
        try {
          if (!credentials?.email || !credentials?.password) return null;

          const foundUser = await User.findOne({ email: credentials.email })
            .lean()
            .exec();

          if (!foundUser?.password) return null;

          const match = await bcrypt.compare(
            credentials.password,
            foundUser.password,
          );
          if (!match) return null;

          // next-auth expects an object representing the signed-in user
          return {
            id: String(foundUser._id),
            name: foundUser.name ?? "",
            email: foundUser.email,
            // This app is admin-focused; treat missing role as Admin
            role: foundUser.role ?? "Admin",
          };
        } catch (error) {
          console.log(error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session?.user) session.user.role = token?.role;
      return session;
    },
    async jwt({ token, user }) {
      if (user?.role) token.role = user.role;
      return token;
    },
  },
};
