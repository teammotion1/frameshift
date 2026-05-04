export default function AdminLoginPage() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center px-5">
      <form method="post" action="/api/auth/login" className="soft-card w-full max-w-md space-y-4 p-8">
        <h1 className="font-heading text-4xl text-ink dark:text-white">Admin Login</h1>
        <input name="email" type="email" placeholder="Email" className="field-input" />
        <input name="password" type="password" placeholder="Password" className="field-input" />
        <button className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 py-3 text-sm text-cream dark:bg-rose dark:text-ink">Sign in</button>
      </form>
    </main>
  );
}
