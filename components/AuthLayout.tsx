import Navbar from "./Navbar";

export default function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <main className="sea-bg relative flex min-h-screen flex-1 items-center justify-center overflow-hidden px-4 py-24">
      <Navbar showLogin={false} />
      <div className="boat pointer-events-none absolute top-1/2 -right-16 hidden h-56 w-[30%] -translate-y-1/2 md:block" aria-hidden />

      <div className="relative z-10 w-full max-w-md rounded-xl border border-white/20 bg-gradient-to-b from-slate-400/70 to-slate-500/60 p-7 shadow-2xl backdrop-blur-md">
        <h1 className="font-serif text-2xl text-navy">{title}</h1>
        <p className="mt-1 text-xs text-navy/70">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </div>
    </main>
  );
}
