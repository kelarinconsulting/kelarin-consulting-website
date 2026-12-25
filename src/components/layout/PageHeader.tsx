import React from "react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { AnnotatedText } from "@/components/effects/AnnotatedText";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  highlightColor?: string;
  subtitle: string;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  highlight,
  highlightColor = "#4ED5F0",
  subtitle,
  children,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-[#CFCFCF]/10 bg-[#14181F] bg-grid-subtle pt-32 pb-14 sm:pt-36 sm:pb-16">
      {/* Subtle ambient glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#4ED5F0]/8 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-56 w-56 rounded-full bg-[#EF8263]/6 blur-[90px]"
      />
      <div className="container relative z-10 mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <Badge variant="cyan" className="mb-5 uppercase">
            {eyebrow}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-[#F1F3F5] sm:text-5xl sm:leading-[1.08]">
            {title}{" "}
            {highlight && (
              <AnnotatedText
                type="underline"
                color={highlightColor}
                delay={350}
              >
                <span>{highlight}</span>
              </AnnotatedText>
            )}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#9BA4B5] sm:text-lg">
            {subtitle}
          </p>
          {children && <div className="mt-7">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
};
