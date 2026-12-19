
import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import {
  Send,
  Instagram,
  Youtube,
  MessageCircle,
  Mail,
  ArrowUpRight,
  Users,
  Briefcase,
} from 'lucide-react';

const businessEmail = 'yenovagaming@gmail.com';


const socialLinks = [
  {
    icon: MessageCircle,
    label: 'Discord',
    description: 'Join the YENOVA community',
    link: 'https://discord.gg/wJdrDXs4wB',
    color: 'text-indigo-400',
    background: 'bg-indigo-500/10',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    description: 'Follow @yenova_gaming06',
    link: 'https://www.instagram.com/yenova_gaming06/',
    color: 'text-pink-400',
    background: 'bg-pink-500/10',
  },
  {
    icon: Youtube,
    label: 'YouTube',
    description: 'Subscribe and watch',
    link: 'https://www.youtube.com/@YENOVAGAMING-06',
    color: 'text-red-400',
    background: 'bg-red-500/10',
  },
];


const Contact = () => {
  const reduceMotion = useReducedMotion();
  const [isSending, setIsSending] = useState(false);

const [status, setStatus] = useState<
  'idle' | 'success' | 'error'
>('idle');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });


const handleSubmit = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  setIsSending(true);
  setStatus('idle');

  try {
    const response = await fetch('/__forms.html', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        'form-name': 'contact',
        'bot-field': '',
        name: formData.name,
        email: formData.email,
        message: formData.message,
      }).toString(),
    });

    if (!response.ok) {
      throw new Error('Submission failed');
    }

    setStatus('success');

    setFormData({
      name: '',
      email: '',
      message: '',
    });
  } catch (error) {
    console.error(error);
    setStatus('error');
  } finally {
    setIsSending(false);
  }
};


  const inputClass =
    'w-full rounded-xl border border-white/10 bg-[#090910] px-4 py-3.5 text-white placeholder:text-gray-600 outline-none transition-colors duration-200 focus:border-purple-500';

  return (
    <section className="relative isolate overflow-hidden bg-[#05050d] px-5 py-20 sm:px-8 lg:py-28">

      {/* Lightweight background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(
              ellipse at 15% 40%,
              rgba(124, 58, 237, 0.10),
              transparent 50%
            ),
            radial-gradient(
              ellipse at 90% 80%,
              rgba(37, 99, 235, 0.08),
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
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-purple-300">
            <MessageCircle className="h-4 w-4" />
            Let's Connect
          </span>

          <h2 className="mb-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Get In{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            Have questions, collaboration ideas or
            business opportunities? Send me a message.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

          {/* Contact form */}
          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.45,
              ease: 'easeOut',
            }}
            className="rounded-2xl border border-purple-500/20 bg-[#11111e] p-6 sm:p-8"
          >

            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">
                <Send className="h-6 w-6 text-purple-400" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">
                  Send a Message
                </h3>

                <p className="mt-1 text-xs text-gray-400">
                  Let's start a conversation.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      name: event.target.value,
                    })
                  }
                  placeholder="Enter your name"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      email: event.target.value,
                    })
                  }
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  maxLength={2000}
                  value={formData.message}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      message: event.target.value,
                    })
                  }
                  placeholder="Write your message here..."
                  className={`${inputClass} resize-y`}
                />

                <p className="mt-1 text-right text-xs text-gray-500">
                  {formData.message.length}/2000
                </p>
              </div>

              
<button
  type="submit"
  disabled={isSending}
  className="gaming-button flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-4 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
>
  {isSending ? (
    <>
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      Sending Message...
    </>
  ) : (
    <>
      <Send className="h-5 w-5" />
      Send Message
    </>
  )}
</button>

<div aria-live="polite">
  {status === 'success' && (
    <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-center text-sm text-green-400">
      Message sent successfully!
      Thank you for contacting YENOVA Gaming.
    </div>
  )}

  {status === 'error' && (
    <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-center text-sm text-red-400">
      Unable to send your message.
      Please try again later.
    </div>
  )}
</div>


            </form>

          </motion.div>

          {/* Community and business */}
          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.45,
              delay: reduceMotion ? 0 : 0.08,
              ease: 'easeOut',
            }}
            className="space-y-6"
          >

            {/* Community card */}
            <div className="rounded-2xl border border-purple-500/20 bg-[#11111e] p-6 sm:p-8">

              <div className="mb-5 flex items-center gap-3">
                <Users className="h-6 w-6 text-purple-400" />

                <h3 className="text-xl font-bold text-white">
                  Join the Community
                </h3>
              </div>

              <p className="mb-6 text-sm leading-relaxed text-gray-400">
                Connect with fellow gamers and stay
                updated with the latest videos,
                live streams and community events.
              </p>

              <div className="space-y-3">

                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  const content = (
                    <>
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${social.background}`}
                      >
                        <Icon
                          className={`h-6 w-6 ${social.color}`}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold text-white">
                          {social.label}
                        </h4>

                        <p className="mt-1 text-xs text-gray-400">
                          {social.link
                            ? social.description
                            : 'Coming soon'}
                        </p>
                      </div>

                      {social.link && (
                        <ArrowUpRight className="h-5 w-5 text-gray-500 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                      )}
                    </>
                  );

                  const cardClass =
                    'group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.025] p-4 transition-colors duration-200';

                  return social.link ? (
                    <a
                      key={social.label}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${cardClass} hover:border-purple-500/30 hover:bg-purple-500/5`}
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={social.label}
                      className={`${cardClass} opacity-60`}
                    >
                      {content}
                    </div>
                  );
                })}

              </div>
            </div>

            {/* Business inquiries */}
            <div className="rounded-2xl border border-purple-500/20 bg-[#11111e] p-6 sm:p-8">

              <div className="mb-5 flex items-center gap-3">
                <Briefcase className="h-6 w-6 text-blue-400" />

                <h3 className="text-xl font-bold text-white">
                  Business Inquiries
                </h3>
              </div>

              <p className="mb-5 text-sm leading-relaxed text-gray-400">
                For sponsorships, partnerships and
                business collaborations, contact me
                directly via email.
              </p>

              <a
                href={`mailto:${businessEmail}`}
                className="group flex items-center gap-3 rounded-xl border border-purple-500/20 bg-purple-500/5 p-4 transition-colors hover:bg-purple-500/10"
              >
                <Mail className="h-5 w-5 shrink-0 text-purple-400" />

                <span className="min-w-0 flex-1 break-all text-sm font-medium text-purple-300">
                  {businessEmail}
                </span>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-purple-400" />
              </a>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
