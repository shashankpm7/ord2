import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCw } from 'lucide-react';
import { LeaderMember, TEAM_MEMBERS } from '../data/content';

const SilhouetteAvatar: React.FC<{ variant: LeaderMember['silhouetteVariant'] }> = ({
  variant,
}) => {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect width="180" height="180" fill="#121212" />
      {/* Subtle geometric engineering backdrop per leader */}
      {variant === 'arch' && (
        <>
          <path
            d="M15 145 C40 60, 140 60, 165 145"
            stroke="rgba(255,196,0,0.22)"
            strokeWidth="1.5"
          />
          <path
            d="M35 145 C55 85, 125 85, 145 145"
            stroke="rgba(255,196,0,0.12)"
            strokeWidth="1"
          />
        </>
      )}
      {variant === 'grid' && (
        <>
          <path d="M0 45 H180 M0 90 H180 M0 135 H180" stroke="rgba(255,196,0,0.12)" />
          <path d="M45 0 V180 M90 0 V180 M135 0 V180" stroke="rgba(255,196,0,0.12)" />
        </>
      )}
      {variant === 'crest' && (
        <>
          <circle cx="90" cy="90" r="64" stroke="rgba(255,196,0,0.18)" strokeDasharray="4 4" />
          <circle cx="90" cy="90" r="44" stroke="rgba(255,196,0,0.12)" />
        </>
      )}
      {variant === 'span' && (
        <>
          <path d="M10 130 L90 48 L170 130" stroke="rgba(255,196,0,0.2)" strokeWidth="1.2" />
          <path d="M10 130 H170" stroke="rgba(255,196,0,0.16)" strokeWidth="1.2" />
        </>
      )}

      {/* Abstract Minimalist Executive Silhouette */}
      <circle
        cx="90"
        cy="66"
        r="24"
        fill="#1E1E1E"
        stroke="rgba(255,196,0,0.55)"
        strokeWidth="1.5"
      />
      <path
        d="M40 162 C44 124, 64 106, 90 106 C116 106, 136 124, 140 162"
        fill="#1B1B1B"
        stroke="rgba(255,196,0,0.55)"
        strokeWidth="1.5"
      />
      <path
        d="M78 108 L90 128 L102 108"
        stroke="#FFC400"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const LeaderFlipCard: React.FC<{ member: LeaderMember; index: number }> = ({
  member,
  index,
}) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setFlipped((prev) => !prev);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${member.name}, ${member.role}. Activate to read biography.`}
      style={{ perspective: 1100 }}
      className="h-[390px] w-full cursor-pointer focus-visible:rounded-[22px]"
    >
      <div
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative h-full w-full"
      >
        {/* Front Face */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="glass-panel absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] p-5"
        >
          <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-white/10">
            <SilhouetteAvatar variant={member.silhouetteVariant} />
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#0A0A0A]/80 px-2.5 py-1 text-[10px] font-medium text-white/70">
              <RotateCw className="h-3 w-3 text-[#FFC400]" />
              Bio
            </span>
          </div>

          <div className="pt-4">
            <p className="text-xs font-medium text-[#FFC400]">{member.tenure}</p>
            <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-white">
              {member.name}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-white/65">
              {member.role}
            </p>
          </div>
        </div>

        {/* Back Face */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="glass-panel absolute inset-0 flex flex-col justify-between rounded-[22px] border-[#FFC400]/45 bg-[#131313] p-6 shadow-[0_0_32px_rgba(255,196,0,0.14)]"
        >
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#FFC400] uppercase">
              Leadership Profile
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              {member.name}
            </h3>
            <p className="mt-1 text-xs font-medium text-white/60">
              {member.role}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-white/80">
              {member.bio}
            </p>
          </div>

          <div className="border-t border-white/10 pt-4">
            <p className="text-xs font-medium text-[#FFC400]">
              {member.credentials}
            </p>
            <p className="mt-1 text-[11px] text-white/50">{member.tenure}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const Team: React.FC = () => {
  return (
    <section
      id="team"
      className="relative overflow-hidden bg-[#111111] py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
              Executive Leadership
            </p>
            <h2
              className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Seasoned Civil Engineers Leading Every Contract.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/65">
            Hover or tap any leadership profile to inspect technical credentials and field experience.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <LeaderFlipCard key={member.id} member={member} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
