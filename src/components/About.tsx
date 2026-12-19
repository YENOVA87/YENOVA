
import { motion, useReducedMotion } from 'framer-motion';
import { Trophy, Users, Clock, Gamepad } from 'lucide-react';

const stats = [
  {
    icon: Clock,
    label: 'Hours Streamed',
    value: '150+',
    color: 'text-purple-400',
    background: 'bg-purple-500/10',
  },
  {
    icon: Gamepad,
    label: 'Games Mastered',
    value: '10+',
    color: 'text-blue-400',
    background: 'bg-blue-500/10',
  },
  {
    icon: Users,
    label: 'Subscribers',
    value: '200+',
    color: 'text-cyan-400',
    background: 'bg-cyan-500/10',
  },
  {
    icon: Trophy,
    label: 'Achievements',
    value: '50+',
    color: 'text-amber-400',
    background: 'bg-amber-500/10',
  },
];

const About = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#080810] px-5 py-20 sm:px-8 lg:py-28">

      {/* Lightweight static background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(
              ellipse at 10% 20%,
              rgba(124, 58, 237, 0.12),
              transparent 50%
            ),
            radial-gradient(
              ellipse at 90% 80%,
              rgba(37, 99, 235, 0.10),
              transparent 50%
            )
          `,
        }}
      />

      {/* Top separator */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      <div className="mx-auto max-w-7xl">

        {/* Section introduction */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 18 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.55,
            ease: 'easeOut',
          }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-purple-300">
            <Gamepad className="h-4 w-4" />
            The Story Behind
          </span>

          <h2 className="mb-6 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            About{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              YENOVA
            </span>
          </h2>

          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            Welcome to the world of elite gaming. As a
            professional gamer and content creator, I bring
            you intense gameplay, expert strategies, and
            unforgettable moments across multiple gaming
            universes.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">
            Join me on this epic journey as we push the
            boundaries of what's possible in competitive
            gaming.
          </p>
        </motion.div>

        {/* Statistics cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : index * 0.07,
                  ease: 'easeOut',
                }}
              >
                <div className="gaming-card group flex h-full flex-col items-center overflow-hidden p-4 text-center sm:p-7">

                  {/* Icon */}
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl sm:h-16 sm:w-16 ${stat.background}`}
                  >
                    <Icon
                      className={`h-6 w-6 sm:h-8 sm:w-8 ${stat.color}`}
                    />
                  </div>

                  {/* Statistic */}
                  <h3 className="mb-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </h3>

                  <p className="text-xs font-medium text-gray-400 sm:text-sm">
                    {stat.label}
                  </p>

                  {/* Decorative accent */}
                  <div className="mt-6 h-0.5 w-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 opacity-60" />

                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Community message */}
        <div className="mt-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 sm:text-sm">
            Play. Stream. Connect. Repeat.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;
