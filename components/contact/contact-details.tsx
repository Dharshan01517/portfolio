"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { revealProps } from "@/animations/scroll-animations";
import {
  CONTACT_EMAIL,
  HERO_LOCATION,
} from "@/constants/portfolio-constants";
import { ContactInfoCard } from "./contact-info-card";

export const ContactDetails: FC = () => (
  <motion.div {...revealProps()} className="lg:col-span-5">
    <p className="text-eyebrow">Let&apos;s Talk</p>
    <h2 className="text-heading mt-3">
      Let&apos;s connect. <br />
      <span className="text-gradient">Let&apos;s grow together.</span>
    </h2>
    <p className="mt-4 leading-relaxed text-neutral-400">
      I am open to connecting about internships, learning opportunities, academic collaboration and entry-level software development roles.
    </p>

    <div className="mt-8 space-y-4">
      <ContactInfoCard
        icon="✉"
        label="Email"
        value={CONTACT_EMAIL}
        href={`mailto:${CONTACT_EMAIL}`}
        gradient="from-coral/30 to-lavender/30"
      />
      <ContactInfoCard
        icon="☎"
        label="Phone"
        value="8428058455"
        href="tel:8428058455"
        gradient="from-mint/30 to-aqua/30"
      />
      <ContactInfoCard
        icon="⌖"
        label="Based In"
        value={`${HERO_LOCATION} · Tamil Nadu, India`}
        gradient="from-aqua/30 to-mint/30"
      />
    </div>
  </motion.div>
);
