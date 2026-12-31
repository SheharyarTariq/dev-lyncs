"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  MegaphoneSimple,
  Microphone,
  RocketLaunch,
  Scissors,
  UserGear,
} from "@phosphor-icons/react";
import { BOOKING_URL } from "@/lib/booking";

const EASE = [0.16, 1, 0.3, 1] as const;

const offerings = [
  {
    icon: CalendarCheck,
    title: "Guest booking",
    description:
      "We find guests who fit your show, reach out, and get the recording on everyone's calendar.",
  },
  {
    icon: Microphone,
    title: "Platform recording",
    description:
      "We set up and run your remote sessions on the recording platform, so you can focus on the conversation.",
  },
  {
    icon: Scissors,
    title: "Editing",
    description:
      "We clean up the audio and video, tighten the pacing, and add your intro and outro.",
  },
  {
    icon: RocketLaunch,
    title: "Publishing",
    description:
      "We write titles and show notes, then schedule each episode on your podcast platforms.",
  },
  {
    icon: UserGear,
    title: "Account management",
    description:
      "We look after your podcast accounts day to day, from episode uploads to profile updates.",
  },
  {
    icon: MegaphoneSimple,
    title: "Help running ads",
    description:
      "We help you plan, set up, and manage ad campaigns that put your show in front of new listeners.",
  },
];

export default function Podcast() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="podcast" className="py-24 md:py-32 bg-cream-100/40">
      <div
        ref={ref}
        className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14"
        >
          <div>
            <p className="text-sm font-semibold text-teal-700 mb-4">
              Devlyncs Podcast Service
            </p>
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-tight tracking-tight text-ink-950">
              You host the show.
              <br />
              <span className="text-teal-600">We handle the rest.</span>
            </h2>
          </div>

          <div className="max-w-[42ch]">
            <p className="text-base leading-relaxed text-ink-800/70 mb-6">
              One team for your whole podcast, from booking the first guest to
              promoting the finished episode.
            </p>
            <a
              href={BOOKING_URL}
              className="group inline-flex items-center gap-2 pl-5 pr-1.5 py-1.5 rounded-full bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors duration-300 shadow-teal"
            >
              Talk about your podcast
              <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                <ArrowRight size={13} weight="bold" />
              </span>
            </a>
          </div>
        </motion.div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {offerings.map(({ icon: Icon, title, description }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.06, ease: EASE }}
              className="border-t border-ink-950/12 pt-6"
            >
              <Icon size={28} className="text-teal-600 mb-4" aria-hidden />
              <h3 className="font-display text-xl font-semibold text-ink-950 mb-2">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-800/70">
                {description}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
