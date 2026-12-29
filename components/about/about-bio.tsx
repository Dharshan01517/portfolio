"use client";

import Image from "next/image";
import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import { fadeInUp } from "@/animations/scroll-animations";
import { HERO_LOCATION, HERO_NAME } from "@/constants/hero-constants";

export const AboutBio: FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.7 }}
      className="glass gradient-border p-6 md:p-8 lg:col-span-7"
    >
      <div className="mb-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-white/15 shadow-xl">
          <Image
            src="/assets/divyadharshan-profile.jpg"
            alt="M.A. Divyadharshan"
            fill
            priority
            sizes="128px"
            className="object-cover object-center"
          />
        </div>
        <div>
          <p className="mb-2 text-sm uppercase tracking-[0.25em] text-neutral-400">Who I Am</p>
          <h3 className="text-2xl font-bold md:text-3xl">{HERO_NAME}</h3>
          <p className="mt-1 text-sm text-neutral-400">{HERO_LOCATION}</p>
        </div>
      </div>
      <p className="text-base leading-relaxed text-neutral-300 md:text-lg">
        I&apos;m a fresher and a Bachelor of Engineering student in Computer Science and Engineering, specializing in Artificial Intelligence and Machine Learning at Ramco Institute of Technology.
      </p>
      <p className="mt-4 leading-relaxed text-neutral-400">
        I enjoy learning programming and solving problems. I&apos;m building my skills in C, C++, Java, Python, SQL, Data Structures and Machine Learning, and applying what I learn through academic projects.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#contact" className="btn-primary"><span>Contact Me</span><span aria-hidden>→</span></a>
        <a href="#work" className="btn-ghost"><span>View My Projects</span></a>
      </div>
    </motion.div>
  );
};
