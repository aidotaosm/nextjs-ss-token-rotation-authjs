import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

// Call the internal API to validate credentials and return a user object
async function getUserFromDb(email?: string, password?: string) {
  const base = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  const res = await fetch(new URL("/api/credentials/verify", base), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.user as {
    id: string;
    email: string;
    name?: string;
    username?: string;
    image?: string;
  };
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        if (!credentials) return null;

        const email =
          typeof credentials.email === "string" ? credentials.email : undefined;
        const password =
          typeof credentials.password === "string"
            ? credentials.password
            : undefined;
        if (!email || !password) return null;

        try {
          const user = await getUserFromDb(email, password);
          if (!user) return null; // invalid credentials
          return user; // success
        } catch (e) {
          // system error (e.g., API/DB down)
          throw new Error("Internal authentication error");
        }
      },
    }),
  ],
});
