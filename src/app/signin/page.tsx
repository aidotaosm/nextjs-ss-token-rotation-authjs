import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";

type SearchParams = Record<string, string | string[] | undefined>;

async function login(formData: FormData) {
  "use server";
  try {
    // Allows passing redirectTo via hidden input or defaults to "/"
    const redirectTo = (formData.get("redirectTo") as string) || "/";
    await signIn("credentials", formData, { redirectTo });
  } catch (err) {
    if (err instanceof AuthError) {
      // Redirect back with a friendly error code the UI can read
      return redirect("/signin?error=CredentialsSignin");
    }
    throw err;
  }
}

export default function SignInPage({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  const errorParam = searchParams?.error;
  const errorMessage =
    errorParam === "CredentialsSignin"
      ? "Invalid email or password. Please try again."
      : typeof errorParam === "string"
      ? "Something went wrong. Please try again."
      : undefined;

  const callbackUrl =
    typeof searchParams?.callbackUrl === "string"
      ? (searchParams?.callbackUrl as string)
      : "/";

  return (
    <div className="min-h-svh flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-neutral-900/60 backdrop-blur shadow-xl">
        <div className="p-8">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Welcome back. Enter your credentials to continue.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-4 rounded-lg border border-red-200/60 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-200">
              {errorMessage}
            </div>
          )}

          <form action={login} className="space-y-4">
            <input type="hidden" name="redirectTo" value={callbackUrl} />

            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium text-neutral-800 dark:text-neutral-200"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="block w-full rounded-lg border border-neutral-300 bg-white/70 px-3 py-2 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-900/60 dark:text-neutral-100"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-sm font-medium text-neutral-800 dark:text-neutral-200"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="block w-full rounded-lg border border-neutral-300 bg-white/70 px-3 py-2 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-900/60 dark:text-neutral-100"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-neutral-900"
            >
              Continue
            </button>
          </form>

          {/* <div className="mt-6 text-center text-sm text-neutral-600 dark:text-neutral-400">
            <span>Forgot your password? </span>
            <a
              className="font-medium text-blue-600 hover:underline"
              href="#"
            >
              Reset it
            </a> */}
          </div>
        </div>
      </div>
    </div>
  );
}
