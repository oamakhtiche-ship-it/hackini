import Link from "next/link";
import Logo from "./Logo";

export default function Navbar({ showLogin = true }: { showLogin?: boolean }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
        <Logo />
        {showLogin && (
          <Link
            href="/login"
            className="btn-gradient rounded-md px-6 py-2 font-serif text-sm text-white shadow-md transition hover:brightness-110"
          >
            LogIn
          </Link>
        )}
      </nav>
    </header>
  );
}
