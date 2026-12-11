import Link from "next/link";
import Logo from "./Logo";

const socials = [
  { name: "Facebook", href: "#", d: "M14 8h3V4h-3c-2.8 0-4 1.7-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6Z" },
  { name: "Instagram", href: "#", d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" },
  { name: "LinkedIn", href: "#", d: "M4 9h4v12H4V9Zm2-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 6h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9Z" },
  { name: "YouTube", href: "#", d: "M22 8.2a3 3 0 0 0-2-2.1C18.2 5.6 12 5.6 12 5.6s-6.2 0-8 .5a3 3 0 0 0-2 2.1A31 31 0 0 0 1.6 12c0 1.3.1 2.6.4 3.8a3 3 0 0 0 2 2.1c1.8.5 8 .5 8 .5s6.2 0 8-.5a3 3 0 0 0 2-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8ZM10 15.2V8.8l5.2 3.2L10 15.2Z" },
  { name: "Twitter", href: "#", d: "M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.9 3.7A11.4 11.4 0 0 1 3.7 4.7a4 4 0 0 0 1.2 5.4c-.6 0-1.3-.2-1.8-.5 0 2 1.4 3.7 3.2 4-.6.2-1.2.2-1.8.1a4 4 0 0 0 3.8 2.8A8 8 0 0 1 2 18.1 11.4 11.4 0 0 0 8.3 20c7.4 0 11.5-6.2 11.5-11.5v-.5c.8-.6 1.5-1.3 2.2-2.2Z" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-12 text-center sm:grid-cols-3 sm:text-left">
        <div className="flex justify-center sm:justify-start">
          <Logo size="lg" />
        </div>

        <ul className="space-y-3 font-serif text-sm">
          <li><Link href="/" className="hover:text-aqua">Home</Link></li>
          <li><Link href="/#about" className="hover:text-aqua">About</Link></li>
          <li><Link href="/#contact" className="hover:text-aqua">ContactUs</Link></li>
        </ul>

        <div className="flex items-center justify-center gap-5 sm:justify-end">
          <div className="text-right">
            <p className="text-sm font-bold uppercase tracking-wide">Still have questions about</p>
            <p className="text-xl font-extrabold uppercase">Contact us</p>
            <p className="mt-2 font-mono text-xs">
              By email{" "}
              <a href="mailto:bahri@gmail.com" className="hover:text-aqua">bahri@gmail.com</a>
            </p>
            <p className="font-mono text-xs text-white/70">Or on social media</p>
          </div>
          <ul className="flex flex-col gap-2 border-l border-white/60 pl-4">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} aria-label={s.name} className="block hover:text-aqua">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <path d={s.d} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
