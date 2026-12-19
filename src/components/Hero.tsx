
import { motion, useReducedMotion } from 'framer-motion';
import { Youtube, ChevronDown, Play } from 'lucide-react';
import logo from '../logo.jpg';

const Hero = () => {
  const reduceMotion = useReducedMotion();

  const youtubeLink =
    'https://www.youtube.com/@YENOVAGAMING-06';

  const scrollToNext = () => {
    const hero = document.getElementById('yenova-hero');
    hero?.nextElementSibling?.scrollIntoView({
      behavior: reduceMotion ? 'instant' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="yenova-hero"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#05050d] px-5 py-28 sm:px-8"
    >
      {/* Lightweight gradient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(
              ellipse at 20% 20%,
              rgba(124, 58, 237, 0.22),
              transparent 50%
            ),
            radial-gradient(
              ellipse at 85% 75%,
              rgba(37, 99, 235, 0.18),
              transparent 50%
            )
          `,
        }}
      />

      {/* Static futuristic grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(139, 92, 246, 0.3) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(139, 92, 246, 0.3) 1px,
              transparent 1px
            )
          `,
          backgroundSize: '60px 60px',
          maskImage:
            'radial-gradient(ellipse at center, black, transparent 80%)',
        }}
      />

      {/* Main content */}
      <div className="relative mx-auto w-full max-w-6xl text-center">

        {/* Creator badge */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2"
        >
          <span className="h-2 w-2 rounded-full bg-purple-400" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-purple-200 sm:text-xs">
            Gaming • Streaming • Content
          </span>
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.6,
            ease: 'easeOut',
          }}
          className="relative mx-auto mb-10 w-fit"
        >
          <motion.div
            animate={
              reduceMotion
                ? { y: 0 }
                : { y: [0, -8, 0] }
            }
            transition={{
              duration: 5,
              repeat: reduceMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            className="relative rounded-full border-2 border-purple-400/50 p-2"
            style={{
              boxShadow:
                '0 0 40px rgba(139, 92, 246, 0.22)',
            }}
          >
            <img
              src={logo}
              alt="YENOVA GAMING Logo"
              width={320}
              height={320}
              decoding="async"
              fetchPriority="high"
              className="h-40 w-40 rounded-full object-cover sm:h-56 sm:w-56 lg:h-72 lg:w-72"
            />
          </motion.div>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: reduceMotion ? 0 : 0.15,
            ease: 'easeOut',
          }}
          className="mb-5 flex flex-col items-center justify-center gap-1 text-[clamp(2.6rem,8vw,6.5rem)] font-black leading-none tracking-tight md:flex-row md:gap-5"
        >
          <span className="bg-gradient-to-r from-white via-blue-200 to-purple-400 bg-clip-text text-transparent">
            YENOVA
          </span>

          <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            GAMING
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: reduceMotion ? 0 : 0.3,
          }}
          className="mx-auto mb-10 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-lg"
        >
          Level up your gaming experience. Epic gameplay,
          exciting live streams and unforgettable moments.
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: reduceMotion ? 0 : 0.4,
          }}
          className="mx-auto flex max-w-lg flex-col justify-center gap-4 sm:flex-row"
        >
          <a
            href={`${youtubeLink}/live`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-4 font-semibold text-white transition-transform duration-200 hover:-translate-y-1 active:scale-95 motion-reduce:transform-none motion-reduce:transition-none"
          >
            <Play className="h-5 w-5 fill-current" />
            Watch Live
          </a>

          <a
            href={`${youtubeLink}/videos`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-8 py-4 font-semibold text-white transition-colors duration-200 hover:border-purple-400/60 hover:bg-purple-500/10"
          >
            <Youtube className="h-6 w-6 text-red-500" />
            Latest Videos
          </a>
        </motion.div>

        {/* Bottom decoration */}
        <div className="mx-auto mt-12 h-px w-40 bg-gradient-to-r from-transparent via-purple-500/60 to-transparent" />

        {/* Scroll button */}
        <button
          type="button"
          onClick={scrollToNext}
          aria-label="Scroll to next section"
          className="mx-auto mt-8 flex h-12 w-12 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/5 text-purple-300 transition-colors hover:bg-purple-500/20 hover:text-white"
        >
          <ChevronDown className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
