import Link from "next/link";
import { Lugrasimo } from "next/font/google";
import LogoIcon from "@/components/LogoIcon";
import s from "./home.module.css";

const lugrasimo = Lugrasimo({ weight: "400", subsets: ["latin"] });

const socials = [
  { name: "Facebook", d: "M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7v-7h-2.5v-3H12V8.8C12 6.3 13.5 5 15.7 5c1 0 2 .1 2.3.1v2.6h-1.6c-1.2 0-1.5.6-1.5 1.5V11h3l-.4 3H15v7h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z" },
  { name: "Instagram", d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Zm0 2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM17.2 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" },
  { name: "LinkedIn", d: "M4 9h4v12H4V9Zm2-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 6h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9Z" },
  { name: "YouTube", d: "M22 8.2a3 3 0 0 0-2-2.1C18.2 5.6 12 5.6 12 5.6s-6.2 0-8 .5a3 3 0 0 0-2 2.1A31 31 0 0 0 1.6 12c0 1.3.1 2.6.4 3.8a3 3 0 0 0 2 2.1c1.8.5 8 .5 8 .5s6.2 0 8-.5a3 3 0 0 0 2-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8ZM10 15.2V8.8l5.2 3.2L10 15.2Z" },
  { name: "Twitter", d: "M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.9 3.7A11.4 11.4 0 0 1 3.7 4.7a4 4 0 0 0 1.2 5.4c-.6 0-1.3-.2-1.8-.5 0 2 1.4 3.7 3.2 4-.6.2-1.2.2-1.8.1a4 4 0 0 0 3.8 2.8A8 8 0 0 1 2 18.1 11.4 11.4 0 0 0 8.3 20c7.4 0 11.5-6.2 11.5-11.5v-.5c.8-.6 1.5-1.3 2.2-2.2Z" },
];

export default function Home() {
  return (
    <div className={s.page}>
      <div className={s.canvas}>
        {/* Une seule photo de fond pour le haut + ABOUT */}
        <div className={s.ocean}>
          <main className={s.sea}>
            <nav className={s.nav}>
              <Link href="/" className={s.logo}>
                <LogoIcon className={s.logoIcon} />
                <span className={`${s.logoText} ${lugrasimo.className}`}>El Bahri</span>
              </Link>
              <Link href="/login" className={`${s.login} ${s.gradient}`}>
                LogIn
              </Link>
            </nav>

            <div className={s.hero}>
              <h1 className={s.title}>
                Respect the Sea,
                <br />
                Fish for
                <br />
                Tomorrow.
              </h1>

              <p className={s.lead}>
                Report your catches, check the authorized areas and follow the rules that
                protect our coastline, from your departure at sea until landing.
              </p>

              <Link href="/signup" className={`${s.cta} ${s.gradient}`}>
                Create my account
              </Link>
            </div>
          </main>

          <section id="about" className={s.about}>
            <h2 className={s.aboutTitle}>ABOUT</h2>
            <p className={s.aboutText}>
              El Bahri is a smart marine management platform dedicated to protecting
              Algeria&apos;s marine resources and promoting sustainable fishing. By connecting
              fishermen with marine experts, El Bahri helps manage fishing regulations, monitor
              fish populations, organize fair fishing schedules, and detect environmental risks
              through technology and data.
            </p>
            <p className={s.motto}>Our Sea. Our Responsibility.</p>
          </section>
        </div>

        <footer id="contact" className={s.footer}>
          <Link href="/" className={s.footerLogo}>
            <LogoIcon className={s.logoIcon} />
            <span className={`${s.logoText} ${lugrasimo.className}`}>El Bahri</span>
          </Link>

          <ul className={s.links}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/#about">About</Link></li>
            <li><Link href="/#contact">ContactUs</Link></li>
          </ul>

          <div className={s.contact}>
            <p className={s.contactSmall}>Still have questions about</p>
            <p className={s.contactBig}>Contact us</p>
            <p className={s.email}>
              By email <a href="mailto:bahri@gmail.com">bahri@gmail.com</a>
            </p>
            <p className={s.social}>Or on social media</p>
          </div>

          <span className={s.divider} aria-hidden />

          <ul className={s.icons}>
            {socials.map((x) => (
              <li key={x.name}>
                <a href="#" aria-label={x.name}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d={x.d} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </div>
  );
}