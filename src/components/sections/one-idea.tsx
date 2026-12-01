"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  Bookmark,
  CircleUserRound,
  Heart,
  MessageSquare,
  Share2,
} from "lucide-react";

import { Avatar, Container, Heading, Reveal, Section } from "@/components/ui";
import { site } from "@/content/site";

/*
   CONFIGURATION
 */

const actionIcons = {
  React: Heart,
  Reply: MessageSquare,
  Save: Bookmark,
  Share: Share2,
} as const;

const actionColors = ["#8878E8", "#A47ACB", "#C47799", "#F17864"];

/* 
   1. DESKTOP FORMAT CONNECTIONS
   Post and Article connect to the central Profile.
 */

function DesktopFormatConnector({
  gradientId,
  reducedMotion,
}: {
  gradientId: string;
  reducedMotion: boolean;
}) {
  const connections = [
    {
      d: "M 0 92 C 58 92, 33 194, 8 194",
      color: "#8878E8",
      begin: "0s",
    },
    {
      d: "M 0 298 C 58 298, 33 194, 8 194",
      color: "#8878E8",
      begin: "0.65s",
    },
    {
      d: "M 160 92 C 102 92, 127 194, 152 194",
      color: "#F17864",
      begin: "0.3s",
    },
    {
      d: "M 160 298 C 102 298, 127 194, 152 194",
      color: "#F17864",
      begin: "0.95s",
    },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 390"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id={`${gradientId}-left`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8878E8" />
          <stop offset="100%" stopColor="#B77AB5" />
        </linearGradient>

        <linearGradient id={`${gradientId}-right`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B77AB5" />
          <stop offset="100%" stopColor="#F17864" />
        </linearGradient>

        <filter
          id={`${gradientId}-format-glow`}
          x="-200%"
          y="-200%"
          width="500%"
          height="500%"
        >
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* Static connection wires */}
      {connections.map((connection, index) => (
        <path
          key={`base-${index}`}
          d={connection.d}
          fill="none"
          stroke={
            index < 2 ? `url(#${gradientId}-left)` : `url(#${gradientId}-right)`
          }
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ))}

      {/* Animated energy particles */}
      {!reducedMotion &&
        connections.map((connection, index) => (
          <g key={`pulse-${index}`}>
            {/* Outer glow */}
            <circle
              r="6"
              fill={connection.color}
              opacity="0.35"
              filter={`url(#${gradientId}-format-glow)`}
            >
              <animateMotion
                path={connection.d}
                begin={connection.begin}
                dur="2.8s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Bright particle */}
            <circle
              r="3"
              fill="#FFFFFF"
              stroke={connection.color}
              strokeWidth="2"
            >
              <animateMotion
                path={connection.d}
                begin={connection.begin}
                dur="2.8s"
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
    </svg>
  );
}

/* 
   2. PROFILE TO CONVERSATION CONNECTION
 */

function DesktopProfileSpine({
  reducedMotion,
  gradientId,
}: {
  reducedMotion: boolean;
  gradientId: string;
}) {
  const path = "M 4 0 L 4 126";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 8 126"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-1/2 top-[76%] z-0 h-[126px] w-2 -translate-x-1/2 overflow-visible"
    >
      <defs>
        <filter
          id={`${gradientId}-spine-glow`}
          x="-200%"
          y="-100%"
          width="500%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      {/* Base wire */}
      <path
        d={path}
        fill="none"
        stroke="#B77AAE"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {!reducedMotion && (
        <>
          <circle
            r="5"
            fill="#B77AAE"
            opacity="0.4"
            filter={`url(#${gradientId}-spine-glow)`}
          >
            <animateMotion path={path} dur="2.5s" repeatCount="indefinite" />
          </circle>

          <circle r="3" fill="white" stroke="#B77AAE" strokeWidth="1.8">
            <animateMotion path={path} dur="2.5s" repeatCount="indefinite" />
          </circle>
        </>
      )}
    </svg>
  );
}

/* 
   3. POST IMAGE PREVIEWS
 */

function PostImagePreviews() {
  return (
    <div
      aria-label="Example post image previews"
      className="mt-4 flex items-center gap-2"
    >
      {/* Mountain preview one */}
      <div
        aria-hidden="true"
        className="relative h-[70px] w-[70px] shrink-0 overflow-hidden rounded-[10px] bg-gradient-to-br from-[#DCE5E9] via-[#B2BDC5] to-[#756A60]"
      >
        <span className="absolute -bottom-2 left-[-10px] h-12 w-24 rotate-[-22deg] bg-[#756354]" />
        <span className="absolute bottom-0 left-0 h-6 w-full bg-[#A28D78]/70" />
      </div>

      {/* Mountain preview two */}
      <div
        aria-hidden="true"
        className="relative h-[70px] w-[70px] shrink-0 overflow-hidden rounded-[10px] bg-gradient-to-br from-[#D7E0E8] via-[#A9B5C0] to-[#77756F]"
      >
        <span className="absolute -bottom-3 -left-3 h-16 w-20 rotate-[18deg] rounded-t-[45%] bg-[#77746C]" />
        <span className="absolute -bottom-5 right-[-12px] h-16 w-16 rotate-[-25deg] rounded-t-[45%] bg-[#514D48]" />
      </div>

      {/* Additional images */}
      <div className="relative grid h-[70px] w-[70px] shrink-0 place-items-center overflow-hidden rounded-[10px] bg-gradient-to-br from-[#655344] via-[#353238] to-[#171827]">
        <span className="font-copy text-sm font-semibold text-white">
          + images
        </span>
      </div>
    </div>
  );
}

/* 
   4. SHORT FORM / POST CARD
 */

function PostFormatCard() {
  const post = site.mocks.heroPost;

  return (
    <article className="relative z-10 flex min-h-[350px] flex-col rounded-xl border border-line bg-paper p-5 shadow-[0_1px_3px_rgba(20,18,35,0.04)] transition-colors duration-200 hover:border-violet/40 sm:p-6 lg:h-[390px]">
      <div>
        {/* Card heading */}
        <div className="flex items-center justify-between gap-3 border-b border-line/80 pb-3">
          <span className="font-mono text-xs tracking-wide text-lavender-text">
            SHORT FORM / 01
          </span>

          <span className="font-copy text-sm text-ink">
            {site.idea.post.badge}
          </span>
        </div>

        {/* Author information */}
        <div className="mt-4 flex items-center gap-3">
          <Avatar
            initials={post.initials}
            label={`${post.author} profile`}
            color="lavender"
            size="md"
          />

          <div className="min-w-0">
            <p className="font-copy text-base font-semibold text-ink">
              {post.author}
            </p>

            <p className="font-copy text-sm text-body">{post.metadata}</p>
          </div>
        </div>

        {/* Post content */}
        <h3 className="mt-4 font-headline text-[24px] font-semibold leading-[1.2] tracking-tight text-ink sm:text-[27px]">
          {post.text}
        </h3>

        <PostImagePreviews />
      </div>

      {/* Post engagement */}
      <div className="mt-auto border-t border-line/80 pt-4">
        <p className="font-copy text-base text-ink">
          {post.reactions} reactions · {post.comments} replies
        </p>

        <p className="mt-1.5 font-copy text-sm leading-5 text-body">
          {site.idea.post.caption}
        </p>
      </div>
    </article>
  );
}

/* 
   5. LONG FORM / ARTICLE CARD
 */

function ArticleFormatCard() {
  const article = site.idea.article;

  return (
    <article className="relative z-10 flex min-h-[350px] flex-col rounded-xl border border-line bg-paper p-5 shadow-[0_1px_3px_rgba(20,18,35,0.04)] transition-colors duration-200 hover:border-coral/40 sm:p-6 lg:h-[390px]">
      <div>
        {/* Card heading */}
        <div className="flex items-center justify-between gap-3 border-b border-line/80 pb-3">
          <span className="font-mono text-xs tracking-wide text-coral-text">
            LONG FORM / 02
          </span>

          <span className="font-copy text-sm text-coral-text">
            {article.readTime}
          </span>
        </div>

        {/* Article cover */}
        <div className="relative mt-4 flex h-[122px] flex-col items-center justify-center overflow-hidden rounded-[15px] bg-gradient-to-r from-[#17132F] via-[#51448F] to-[#FC745C] text-center text-white">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-7 -top-12 h-40 w-40 rounded-full border-[16px] border-white/10"
          />

          <span className="relative font-copy text-[23px] font-bold tracking-wide">
            WRITESPACE
          </span>

          <span className="relative mt-1 font-mono text-sm tracking-wider text-white/90">
            ARTICLE
          </span>
        </div>

        {/* Article title */}
        <h3 className="mt-4 font-headline text-[24px] font-semibold leading-[1.2] tracking-tight text-ink sm:text-[27px]">
          {article.title}
        </h3>

        {/* Article description */}
        <p className="mt-2 line-clamp-2 font-copy text-sm leading-5 text-body">
          {article.caption}
        </p>
      </div>

      {/* Article footer */}
      <div className="mt-auto pt-4">
        <p className="font-mono text-xs tracking-wide text-coral-text">
          OPEN TO A DEEPER CONVERSATION
        </p>
      </div>
    </article>
  );
}

/* 
   6. CENTRAL PROFILE HUB
 */

function ProfileHub({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="relative z-10 flex translate-y-[14px] flex-col items-center gap-3">
      {/* Outer dashed ring */}
      <div className="relative grid h-[144px] w-[144px] shrink-0 place-items-center rounded-full border border-dashed border-[#BDB7AA] bg-transparent">
        {/* Inner profile circle */}
        <div className="relative grid h-[126px] w-[126px] place-items-center rounded-full border border-line bg-surface shadow-[0_0_20px_rgba(136,120,232,0.06)]">
          {!reducedMotion && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-violet/30"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          <CircleUserRound
            aria-hidden="true"
            className="h-12 w-12 text-violet"
            strokeWidth={1.7}
          />

          {/* Coral accent */}
          <span className="absolute right-[7px] top-[8px] h-[17px] w-[17px] rounded-full bg-coral ring-[5px] ring-surface" />
        </div>
      </div>

      <span className="font-mono text-sm tracking-wide text-ink">
        ONE PROFILE
      </span>
    </div>
  );
}

/* 
   7. DESKTOP ACTION BRANCH CONNECTOR
 */

function DesktopActionConnector({ reducedMotion }: { reducedMotion: boolean }) {
  const stemPath = "M 280 0 L 280 12";

  const branches = [
    {
      d: "M 280 12 C 280 21, 270 21, 260 21 L 70 21 L 70 46",
      color: "#8878E8",
      begin: "0s",
    },
    {
      d: "M 280 12 C 280 21, 275 21, 270 21 L 210 21 L 210 46",
      color: "#A47ACB",
      begin: "0.45s",
    },
    {
      d: "M 280 12 C 280 21, 285 21, 290 21 L 350 21 L 350 46",
      color: "#C47799",
      begin: "0.9s",
    },
    {
      d: "M 280 12 C 280 21, 290 21, 300 21 L 490 21 L 490 46",
      color: "#F17864",
      begin: "1.35s",
    },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 46"
      preserveAspectRatio="none"
      className="pointer-events-none mx-auto h-[46px] w-full max-w-[560px] overflow-visible"
    >
      {/* Center stem */}
      <path
        d={stemPath}
        fill="none"
        stroke="#B77AAE"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Static branches */}
      {branches.map((branch, index) => (
        <path
          key={`branch-${index}`}
          d={branch.d}
          fill="none"
          stroke={branch.color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}

      {!reducedMotion && (
        <>
          {/* Central moving pulse */}
          <g>
            <circle r="5" fill="#B77AAE" opacity="0.3">
              <animateMotion
                path={stemPath}
                dur="2.6s"
                repeatCount="indefinite"
              />
            </circle>

            <circle r="2.8" fill="white" stroke="#B77AAE" strokeWidth="1.8">
              <animateMotion
                path={stemPath}
                dur="2.6s"
                repeatCount="indefinite"
              />
            </circle>
          </g>

          {/* Four moving branch pulses */}
          {branches.map((branch, index) => (
            <g key={`branch-pulse-${index}`}>
              <circle r="5.5" fill={branch.color} opacity="0.3">
                <animateMotion
                  path={branch.d}
                  begin={branch.begin}
                  dur="2.8s"
                  repeatCount="indefinite"
                />
              </circle>

              <circle
                r="2.8"
                fill="white"
                stroke={branch.color}
                strokeWidth="1.8"
              >
                <animateMotion
                  path={branch.d}
                  begin={branch.begin}
                  dur="2.8s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

/* 
   8. MOBILE ACTION BRANCH CONNECTOR
 */

function MobileActionConnector({ reducedMotion }: { reducedMotion: boolean }) {
  const stemPath = "M 160 0 L 160 12";

  const branches = [
    {
      d: "M 160 12 C 160 21, 150 21, 140 21 L 40 21 L 40 46",
      color: "#8878E8",
      begin: "0s",
    },
    {
      d: "M 160 12 C 160 21, 158 21, 156 21 L 120 21 L 120 46",
      color: "#A47ACB",
      begin: "0.45s",
    },
    {
      d: "M 160 12 C 160 21, 162 21, 164 21 L 200 21 L 200 46",
      color: "#C47799",
      begin: "0.9s",
    },
    {
      d: "M 160 12 C 160 21, 170 21, 180 21 L 280 21 L 280 46",
      color: "#F17864",
      begin: "1.35s",
    },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 46"
      preserveAspectRatio="none"
      className="pointer-events-none mx-auto h-[46px] w-full max-w-[320px] overflow-visible"
    >
      <path
        d={stemPath}
        fill="none"
        stroke="#B77AAE"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {branches.map((branch, index) => (
        <path
          key={`mobile-branch-${index}`}
          d={branch.d}
          fill="none"
          stroke={branch.color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}

      {!reducedMotion &&
        branches.map((branch, index) => (
          <g key={`mobile-pulse-${index}`}>
            <circle r="5" fill={branch.color} opacity="0.3">
              <animateMotion
                path={branch.d}
                begin={branch.begin}
                dur="2.8s"
                repeatCount="indefinite"
              />
            </circle>

            <circle
              r="2.8"
              fill="white"
              stroke={branch.color}
              strokeWidth="1.8"
            >
              <animateMotion
                path={branch.d}
                begin={branch.begin}
                dur="2.8s"
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
    </svg>
  );
}

/* 
   9. SHARED INTERACTIONS
 */

function SharedActions({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div
      role="group"
      aria-label="Interactions shared by Posts and Articles"
      className="mx-auto grid w-full max-w-[320px] grid-cols-4 gap-2 sm:max-w-[560px] sm:gap-0"
    >
      {site.idea.sharedActions.map((action, index) => {
        const Icon = actionIcons[action as keyof typeof actionIcons];

        if (!Icon) return null;

        const accent = actionColors[index % actionColors.length];

        return (
          <motion.div
            key={action}
            className="flex min-w-0 flex-col items-center gap-2 text-center"
            animate={
              reducedMotion
                ? undefined
                : {
                    y: [0, -2, 0],
                  }
            }
            transition={
              reducedMotion
                ? undefined
                : {
                    duration: 3,
                    delay: index * 0.15,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          >
            {/* Circular action icon */}
            <span className="relative grid h-12 w-12 place-items-center rounded-full border border-[#D7D2C8] bg-[#FBFAF7] sm:h-16 sm:w-16">
              <Icon
                aria-hidden="true"
                className="h-6 w-6 text-ink sm:h-[29px] sm:w-[29px]"
                strokeWidth={1.8}
              />

              {/* Colored indicator */}
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full ring-[3px] ring-[#F4F1EA]"
                style={{ backgroundColor: accent }}
              />
            </span>

            <span className="font-copy text-sm text-ink sm:text-base">
              {action}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

/* 
   10. CONVERSATION PANEL
 */

function ConversationPanel({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="relative z-10 px-3 py-5 sm:px-7">
      <p className="text-center font-mono text-xs tracking-wide text-ink sm:text-sm">
        THE CONVERSATION CONTINUES
      </p>

      <div className="mt-1">
        {/* Desktop animated connections */}
        <div className="hidden sm:block">
          <DesktopActionConnector reducedMotion={reducedMotion} />
        </div>

        {/* Mobile animated connections */}
        <div className="sm:hidden">
          <MobileActionConnector reducedMotion={reducedMotion} />
        </div>

        <SharedActions reducedMotion={reducedMotion} />
      </div>
    </div>
  );
}

/* 
   11. MOBILE VERTICAL CONNECTION
 */

function MobileFlowConnector({
  reducedMotion,
  accent = "#8878E8",
  begin = "0s",
}: {
  reducedMotion: boolean;
  accent?: string;
  begin?: string;
}) {
  const path = "M 4 0 L 4 32";

  const baseColor = accent === "#F17864" ? "#F6C8BE" : "#D9D1F1";

  return (
    <div className="flex justify-center py-1 lg:hidden">
      <svg
        aria-hidden="true"
        viewBox="0 0 8 32"
        className="h-8 w-2 overflow-visible"
      >
        <path
          d={path}
          fill="none"
          stroke={baseColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {!reducedMotion && (
          <>
            <circle r="5" fill={accent} opacity="0.3">
              <animateMotion
                path={path}
                begin={begin}
                dur="2.2s"
                repeatCount="indefinite"
              />
            </circle>

            <circle r="2.8" fill="white" stroke={accent} strokeWidth="1.8">
              <animateMotion
                path={path}
                begin={begin}
                dur="2.2s"
                repeatCount="indefinite"
              />
            </circle>
          </>
        )}
      </svg>
    </div>
  );
}

/* 
   12. MAIN ONE IDEA SECTION
 */

export function OneIdea() {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = prefersReducedMotion === true;

  // Unique IDs prevent SVG gradient and filter collisions.
  const generatedId = useId();
  const gradientId = `idea-flow-${generatedId.replace(/:/g, "")}`;

  return (
    <Section
      id="idea"
      background="surface"
      className="overflow-x-clip border-y border-line"
    >
      <Container>
        <div className="mx-auto max-w-content">
          {/* Section heading */}
          <Reveal>
            <div className="max-w-copy">
              <Heading level={2}>{site.idea.heading}</Heading>

              <p className="mt-4 font-copy text-base leading-7 text-body sm:text-[17px]">
                {site.idea.description}
              </p>
            </div>
          </Reveal>

          {/* =====================================================
              DESKTOP LAYOUT

              POST  ─────┐
                        │
                        PROFILE
                        │
              ARTICLE ──┘

                        |
                        |
                CONVERSATION PANEL
                  /   /  \   \
              REACT REPLY SAVE SHARE
          ====================================================== */}

          <div className="relative mt-12 hidden lg:block">
            {/* Three-column layout */}
            <div className="relative grid grid-cols-[minmax(0,1fr)_160px_minmax(0,1fr)] items-stretch">
              {/* Left: Post */}
              <PostFormatCard />

              {/* Center: Profile hub and connections */}
              <div className="relative flex h-[390px] items-center justify-center">
                <DesktopFormatConnector
                  gradientId={gradientId}
                  reducedMotion={reducedMotion}
                />

                <DesktopProfileSpine
                  reducedMotion={reducedMotion}
                  gradientId={gradientId}
                />

                <ProfileHub reducedMotion={reducedMotion} />
              </div>

              {/* Right: Article */}
              <ArticleFormatCard />
            </div>

            {/* Shared conversation panel */}
            <div className="relative mt-8">
              <ConversationPanel reducedMotion={reducedMotion} />
            </div>
          </div>

          {/* =====================================================
              MOBILE LAYOUT

              Post
               |
              Article
               |
              Profile
               |
              Conversation
          ====================================================== */}

          <div className="mt-10 flex flex-col lg:hidden">
            <PostFormatCard />

            <MobileFlowConnector
              reducedMotion={reducedMotion}
              accent="#8878E8"
              begin="0s"
            />

            <ArticleFormatCard />

            <MobileFlowConnector
              reducedMotion={reducedMotion}
              accent="#F17864"
              begin="0.4s"
            />

            <ProfileHub reducedMotion={reducedMotion} />

            <MobileFlowConnector
              reducedMotion={reducedMotion}
              accent="#8878E8"
              begin="0.8s"
            />

            <div className="mt-2">
              <ConversationPanel reducedMotion={reducedMotion} />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
