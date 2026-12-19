
import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';

import {
  Menu,
  X,
  Gamepad2,
  Instagram,
  Youtube,
  MessageCircle,
} from 'lucide-react';

const menuItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Content', id: 'content' },
  { name: 'Stream', id: 'stream' },
  { name: 'Contact', id: 'contact' },
];

const socialLinks = [
  {
    name: 'Instagram',
    icon: Instagram,
    link: 'https://www.instagram.com/yenova_gaming06/',
    color: 'hover:text-pink-400',
  },
  {
    name: 'Discord',
    icon: MessageCircle,
    link: 'https://discord.gg/wJdrDXs4wB',
    color: 'hover:text-indigo-400',
  },
  {
    name: 'YouTube',
    icon: Youtube,
    link: 'https://www.youtube.com/@YENOVAGAMING-06',
    color: 'hover:text-red-400',
  },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false);

  const [activeSection, setActiveSection] =
    useState('home');

  const reduceMotion = useReducedMotion();

  // Lightweight scroll listener
  useEffect(() => {
    let frame = 0;

    const handleScroll = () => {
      if (frame) return;

      frame = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 50);
        frame = 0;
      });
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Active section detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      }
    );

    menuItems.forEach(({ id }) => {
      const section = document.getElementById(id);

      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Close mobile menu with Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () =>
      window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleScrollToSection = (section: string) => {
    setActiveSection(section);
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.nav
      initial={reduceMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        ease: 'easeOut',
      }}
      aria-label="Main navigation"
      className={`fixed inset-x-0 top-0 z-50 border-b
        transition-colors duration-300 ${
          isScrolled || isMobileMenuOpen
            ? 'border-purple-500/20 bg-[#080810]'
            : 'border-transparent bg-transparent'
        }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="flex h-20 items-center justify-between">

          {/* Brand logo */}
          <a
            href="#home"
            onClick={() => handleScrollToSection('home')}
            className="group flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10">
              <Gamepad2
                className="h-6 w-6 text-purple-400 transition-transform duration-300 motion-safe:group-hover:-rotate-12"
              />
            </div>

            <span className="bg-gradient-to-r from-white via-purple-300 to-blue-400 bg-clip-text text-xl font-black tracking-widest text-transparent sm:text-2xl">
              YENOVA
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-7 lg:flex">
            {menuItems.map(({ name, id }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => handleScrollToSection(id)}
                aria-current={
                  activeSection === id ? 'location' : undefined
                }
                className={`group relative py-3 text-sm font-semibold tracking-wide transition-colors duration-200 ${
                  activeSection === id
                    ? 'text-purple-300'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {name}

                <span
                  className={`absolute inset-x-0 bottom-1 h-0.5 origin-left rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-transform duration-200 ${
                    activeSection === id
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Desktop social media icons */}
          <div className="hidden items-center gap-3 border-l border-white/10 pl-6 lg:flex">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-400 transition-colors duration-200 hover:border-purple-500/30 hover:bg-purple-500/10 ${social.color}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={
              isMobileMenuOpen ? 'Close menu' : 'Open menu'
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() =>
              setIsMobileMenuOpen((previous) => !previous)
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-200 transition-colors hover:bg-purple-500/20 lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>

        {/* Mobile navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={
                reduceMotion ? false : { opacity: 0, y: -8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -8,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
                ease: 'easeOut',
              }}
              className="absolute inset-x-0 top-full border-b border-purple-500/20 bg-[#080810] px-5 pb-5 pt-2 lg:hidden"
            >
              <div className="flex flex-col gap-2">
                {menuItems.map(({ name, id }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => handleScrollToSection(id)}
                    aria-current={
                      activeSection === id
                        ? 'location'
                        : undefined
                    }
                    className={`rounded-xl px-5 py-3.5 text-sm font-semibold transition-colors ${
                      activeSection === id
                        ? 'border border-purple-500/30 bg-purple-500/10 text-purple-300'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {name}
                  </a>
                ))}
              </div>

              {/* Mobile social media links */}
              <div className="mt-5 border-t border-white/10 pt-5">

                <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Follow YENOVA
                </p>

                <div className="flex items-center justify-center gap-4">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-colors hover:bg-purple-500/10 ${social.color}`}
                      >
                        <Icon className="h-6 w-6" />
                      </a>
                    );
                  })}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.nav>
  );
};

export default Navbar;
