
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import {
  Play,
  ThumbsUp,
  Eye,
  X,
  Youtube,
  ArrowUpRight,
  Film,
} from 'lucide-react';

const youtubeChannel =
  'https://www.youtube.com/@YENOVAGAMING-06';

const videos = [
  {
    id: 'pMmxJtkFMgQ',
    title: 'PC Building',
    category: 'PC & TECHNOLOGY',
    views: '1.2M',
    likes: '250K',
    duration: '18:24',
  },
  {
    id: '0a9WLXWkzhU',
    title: 'Euro Truck Simulator 2 | TMP |',
    category: 'SIMULATION',
    views: '800K',
    likes: '150K',
    duration: '12:45',
  },
  {
    id: 'cU-W8yykZcI',
    title: 'GTA V',
    category: 'GAMING',
    views: '2.1M',
    likes: '425K',
    duration: '21:30',
  },
];

const Content = () => {
  const [playingVideo, setPlayingVideo] =
    useState<string | null>(null);

  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#05050d] px-5 py-20 sm:px-8 lg:py-28">

      {/* Lightweight background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(
              ellipse at 50% 0%,
              rgba(124, 58, 237, 0.12),
              transparent 55%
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
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-purple-300">
            <Film className="h-4 w-4" />
            Featured Videos
          </span>

          <h2 className="mb-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Latest{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Content
            </span>
          </h2>

          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            Explore my latest gaming videos, tutorials,
            exciting adventures and epic moments.
          </p>
        </motion.div>

        {/* Video cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {videos.map((video, index) => (
            <motion.article
              key={video.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 16 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion ? 0 : index * 0.07,
                ease: 'easeOut',
              }}
              className="gaming-card flex h-full flex-col overflow-hidden"
            >

              {/* Video thumbnail / player */}
              <div className="group relative aspect-video overflow-hidden bg-[#10101a]">

                {playingVideo === video.id ? (
                  <>
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`}
                      title={video.title}
                      className="absolute inset-0 h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />

                    {/* Close player */}
                    <button
                      type="button"
                      onClick={() => setPlayingVideo(null)}
                      aria-label="Close video player"
                      className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-black/90 text-white transition-colors hover:bg-red-600"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </>
                ) : (
                  <>
                    <img
                      src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      width={480}
                      height={360}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />

                    {/* Thumbnail overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* Play button */}
                    <button
                      type="button"
                      aria-label={`Play ${video.title}`}
                      onClick={() =>
                        setPlayingVideo(video.id)
                      }
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-violet-600 text-white transition-transform duration-200 motion-safe:group-hover:scale-110 active:scale-95 sm:h-16 sm:w-16">
                        <Play className="ml-1 h-6 w-6 fill-current" />
                      </span>
                    </button>

                    {/* Video duration */}
                    <span className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-black/90 px-2.5 py-1 text-xs font-semibold text-white">
                      {video.duration}
                    </span>
                  </>
                )}

              </div>

              {/* Card details */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">

                <span className="mb-3 w-fit rounded-md border border-purple-500/20 bg-purple-500/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-purple-300">
                  {video.category}
                </span>

                <h3 className="mb-5 text-xl font-bold leading-snug text-white">
                  {video.title}
                </h3>

                {/* Video statistics */}
                <div className="mt-auto flex items-center gap-5 border-t border-white/5 pt-4 text-sm text-gray-400">

                  <span className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-blue-400" />
                    {video.views}
                  </span>

                  <span className="flex items-center gap-2">
                    <ThumbsUp className="h-4 w-4 text-purple-400" />
                    {video.likes}
                  </span>

                </div>

                {/* External video link */}
                <a
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-gray-200 transition-colors duration-200 hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-white"
                >
                  Watch on YouTube
                  <ArrowUpRight className="h-4 w-4" />
                </a>

              </div>
            </motion.article>
          ))}

        </div>

        {/* View all videos */}
        <div className="mt-12 flex justify-center">
          <a
            href={`${youtubeChannel}/videos`}
            target="_blank"
            rel="noopener noreferrer"
            className="gaming-button inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-4 font-semibold text-white"
          >
            <Youtube className="h-5 w-5" />
            Explore All Videos
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Content;
