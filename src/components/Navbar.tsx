
import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';

import { Menu, X, Gamepad2 } from 'lucide-react';

const menuItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Content', id: 'content' },
  { name: 'Stream', id: 'stream' },
  { name: 'Contact', id: 'contact' },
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

  // Efficient active section detection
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
      transition={{ duration: 0.45, ease: 'easeOut' }}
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
          <div className="hidden items-center gap-7 md:flex">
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
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-200 transition-colors hover:bg-purple-500/20 md:hidden"
          >
            {isMobileMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>

        {/* Lightweight mobile navigation */}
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
              className="absolute inset-x-0 top-full border-b border-purple-500/20 bg-[#080810] px-5 pb-5 pt-2 md:hidden"
            >
              <div className="flex flex-col gap-2">
                {menuItems.map(({ name, id }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() =>
                      handleScrollToSection(id)
                    }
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
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.nav>
  );
};

export default Navbar;
