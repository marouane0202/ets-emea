import AuthForm from "./AuthForm";

export const metadata = {
  title: "Sign in | ETS Reservation System",
};

export default function AuthPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div className="absolute left-6 top-6 hidden font-mono text-xs font-bold uppercase text-[#0f766e] sm:block">
        hello / bonjour / hola / salam
      </div>
      <div className="absolute bottom-8 right-6 hidden max-w-xs text-right font-mono text-sm font-semibold leading-7 text-[#172026]/25 md:block">
        vocabulaire<br />phrasebook<br />conversation<br />accent
      </div>
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-lg border border-[#0f766e]/25 bg-[#e6fbf7] font-mono text-lg font-black text-[#115e59]">
            Aa
          </div>
          <h1 className="mt-2 text-3xl font-bold text-[#172026]">ETS Reservation System</h1>
          <p className="mt-2 text-sm text-[#6b6256]">
            Sign in or create an account to continue
          </p>
        </div>
        <AuthForm />
      </div>
    </div>
  );
}
