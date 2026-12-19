
import {
  Gamepad2,
  Heart,
  Youtube,
  Instagram,
  MessageCircle,
  Mail,
  ArrowUp,
  ArrowUpRight,
} from 'lucide-react';

const navigation = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Content', id: 'content' },
  { name: 'Stream', id: 'stream' },
  { name: 'Contact', id: 'contact' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-purple-500/20 bg-[#080810]">

      {/* Lightweight background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(124, 58, 237, 0.12), transparent 65%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-5 pb-6 pt-14 sm:px-8">

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          {/* Brand information */}
          <div>
            <a
              href="#home"
              className="group mb-5 inline-flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10">
                <Gamepad2 className="h-7 w-7 text-purple-400 transition-transform duration-200 motion-safe:group-hover:-rotate-12" />
              </div>

              <span className="bg-gradient-to-r from-white via-purple-300 to-blue-400 bg-clip-text text-2xl font-black tracking-widest text-transparent">
                YENOVA
              </span>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              Gaming beyond limits. Epic gameplay,
              exciting live streams and unforgettable
              moments.
            </p>

            {/* Social media icons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">

              {/* YouTube */}
              <a
                href="https://www.youtube.com/@YENOVAGAMING-06"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube channel"
                title="YouTube"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 transition-colors hover:bg-red-500 hover:text-white"
              >
                <Youtube className="h-5 w-5" />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/yenova_gaming06/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                title="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-pink-500/20 bg-pink-500/10 text-pink-400 transition-colors hover:bg-pink-600 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>

              {/* Discord */}
              <a
                href="https://discord.gg/wJdrDXs4wB"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Join Discord server"
                title="Discord"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 transition-colors hover:bg-indigo-600 hover:text-white"
              >
                <MessageCircle className="h-5 w-5" />
              </a>

              {/* Email */}
              <a
                href="mailto:yenovagaming@gmail.com"
                aria-label="Email YENOVA Gaming"
                title="Email"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400 transition-colors hover:bg-purple-600 hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>

            </div>
          </div>

          {/* Quick navigation */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">
              Quick Links
            </h3>

            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-4">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-purple-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-purple-500/60" />
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Community */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">
              Join the Community
            </h3>

            <p className="mb-5 text-sm leading-relaxed text-gray-400">
              Stay connected with YENOVA Gaming.
              Watch the latest videos, follow updates
              and join our Discord community.
            </p>

            <div className="flex flex-col items-start gap-3">

              <a
                href="https://www.youtube.com/@YENOVAGAMING-06"
                target="_blank"
                rel="noopener noreferrer"
                className="gaming-button inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3.5 text-sm font-semibold text-white"
              >
                <Youtube className="h-5 w-5" />
                Subscribe Now
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="https://discord.gg/wJdrDXs4wB"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-5 py-3.5 text-sm font-semibold text-indigo-300 transition-colors hover:bg-indigo-500/20"
              >
                <MessageCircle className="h-5 w-5" />
                Join Discord
                <ArrowUpRight className="h-4 w-4" />
              </a>

            </div>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="mt-12 border-t border-white/10 pt-6">

          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">

            <div className="text-center md:text-left">

              <p className="text-xs leading-relaxed text-gray-400">
                © {currentYear} YENOVA Gaming.
                All rights reserved.
              </p>

              <p className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-xs text-gray-500 md:justify-start">
                Made with
                <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" />
                by Prathamesh and Pranavdeep Singh
              </p>

            </div>

            {/* Back to top */}
            <a
              href="#home"
              className="group inline-flex items-center gap-3 rounded-xl border border-purple-500/20 bg-purple-500/5 px-4 py-3 text-xs font-semibold text-purple-300 transition-colors hover:bg-purple-500/15"
            >
              Back to Top

              <ArrowUp className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-1" />
            </a>

          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
