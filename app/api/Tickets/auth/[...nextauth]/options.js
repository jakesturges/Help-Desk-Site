import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";

export const options = {
  providers: [
    GitHubProvider({
      profile(profile) {
        const userrole =
          profile?.email === "jakersturges@gmail.com" ? "Admin" : "GitHub User";
        return { ...profile, role: userrole };
      },
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    GoogleProvider({
      profile(profile) {
        const userrole =
          profile?.email === "jakersturges@gmail.com" ? "Admin" : "Google User";
        return { ...profile, id: profile.sub, role: userrole };
      },
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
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
