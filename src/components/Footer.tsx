
import {
  Gamepad2,
  Heart,
  Youtube,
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

            <div className="mt-6 flex items-center gap-3">

              <a
                href="https://www.youtube.com/@YENOVAGAMING-06"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube channel"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 transition-colors hover:bg-red-500 hover:text-white"
              >
                <Youtube className="h-5 w-5" />
              </a>

              <a
                href="mailto:yenovagaming@gmail.com"
                aria-label="Email YENOVA Gaming"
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

          {/* YouTube community */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">
              Join the Community
            </h3>

            <p className="mb-5 text-sm leading-relaxed text-gray-400">
              Subscribe to stay updated with my latest
              videos and live streams.
            </p>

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
                by Prathamesh and YENOVA GAMING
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
