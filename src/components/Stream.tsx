
import { motion, useReducedMotion } from 'framer-motion';

import {
  Calendar,
  Clock,
  Users,
  Gamepad2,
  Radio,
  Youtube,
  Play,
  Bell,
  ArrowUpRight,
} from 'lucide-react';

import logo from '../logo.jpg';

const youtubeLink =
  'https://www.youtube.com/@YENOVAGAMING-06';

// Update these details before your next stream
const nextStream = {
  date: 'To Be Announced',
  time: 'Stay Tuned',
  game: 'Upcoming Gaming Session',
  event: 'Community Live Stream',
};

const Stream = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#080810] px-5 py-20 sm:px-8 lg:py-28">

      {/* Lightweight background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(
              ellipse at 15% 50%,
              rgba(124, 58, 237, 0.12),
              transparent 50%
            ),
            radial-gradient(
              ellipse at 90% 50%,
              rgba(37, 99, 235, 0.10),
              transparent 50%
            )
          `,
        }}
      />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 16 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease: 'easeOut',
          }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-red-300">
            <Radio className="h-4 w-4" />
            Streaming Zone
          </span>

          <h2 className="mb-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Live{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Stream
            </span>
          </h2>

          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            Join me live for epic gaming sessions,
            community events and exclusive content.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">

          {/* Stream schedule */}
          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              ease: 'easeOut',
            }}
            className="flex h-full flex-col rounded-2xl border border-purple-500/20 bg-[#11111e] p-6 sm:p-8"
          >

            <div className="mb-7 flex items-center justify-between gap-3">
              <h3 className="text-2xl font-bold text-white">
                Next Stream
              </h3>

              <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
                Upcoming
              </span>
            </div>

            <div className="space-y-3">

              {[
                {
                  icon: Calendar,
                  label: 'Stream Date',
                  value: nextStream.date,
                },
                {
                  icon: Clock,
                  label: 'Stream Time',
                  value: nextStream.time,
                },
                {
                  icon: Gamepad2,
                  label: 'Game',
                  value: nextStream.game,
                },
                {
                  icon: Users,
                  label: 'Event',
                  value: nextStream.event,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.025] p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10">
                      <Icon className="h-5 w-5 text-purple-400" />
                    </div>

                    <div>
                      <p className="mb-1 text-xs text-gray-500">
                        {item.label}
                      </p>

                      <p className="text-sm font-semibold text-gray-200 sm:text-base">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

            {/* Channel notification link */}
            <a
              href={youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="gaming-button mt-7 flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-4 font-semibold text-white"
            >
              <Bell className="h-5 w-5" />
              Subscribe for Updates
            </a>

            <p className="mt-3 text-center text-xs text-gray-500">
              Subscribe and enable notifications on YouTube.
            </p>

          </motion.div>

          {/* Stream preview */}
          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : 0.08,
              ease: 'easeOut',
            }}
            className="relative isolate flex min-h-[400px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0d0d19] p-8 text-center"
          >

            {/* Static gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background: `
                  radial-gradient(
                    circle at center,
                    rgba(124, 58, 237, 0.22),
                    transparent 65%
                  )
                `,
              }}
            />

            {/* Static grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern opacity-40"
            />

            {/* Platform label */}
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2">
              <Youtube className="h-4 w-4 text-red-400" />

              <span className="text-xs font-semibold text-red-300">
                YOUTUBE LIVE
              </span>
            </div>

            {/* Channel logo */}
            <img
              src={logo}
              alt="YENOVA GAMING"
              width={160}
              height={160}
              loading="lazy"
              decoding="async"
              className="mb-6 mt-8 h-28 w-28 rounded-full border-2 border-purple-400/40 object-cover sm:h-36 sm:w-36"
            />

            <h3 className="mb-3 text-2xl font-black tracking-wide text-white sm:text-3xl">
              YENOVA GAMING
            </h3>

            <p className="mb-7 text-sm text-gray-400">
              Your destination for epic live gaming.
            </p>

            {/* Functional live stream link */}
            <a
              href={`${youtubeLink}/streams`}
              target="_blank"
              rel="noopener noreferrer"
              className="gaming-button inline-flex items-center justify-center gap-3 rounded-xl bg-red-600 px-7 py-4 font-semibold text-white hover:bg-red-700"
            >
              <Play className="h-5 w-5 fill-current" />
              Watch Live
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <span className="mt-4 text-xs text-gray-500">
              Opens YouTube live stream
            </span>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Stream;
