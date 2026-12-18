import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { NavDestination } from '../config/navigation';
import { useIconSoundManager } from '../controllers/SoundController';
import { AnimatedNavigationIcon } from './icons/AnimatedNavigationIcon';
import { NavigationTooltip } from './NavigationTooltip';

interface NavigationItemProps {
  item: NavDestination;
  collapsed: boolean;
  isActive: boolean;
  onSelect?: () => void;
}

export const ICON_COLOR_THEMES: Record<
  string,
  { bg: string; fg: string; activeBg: string }
> = {
  'home-lounge': {
    bg: 'bg-[#F1ECFF]',
    fg: 'text-[#8968E8]',
    activeBg: 'bg-[#8968E8] text-white',
  },
  immersion: {
    bg: 'bg-[#EAE2FF]',
    fg: 'text-[#7652DF]',
    activeBg: 'bg-[#8968E8] text-white',
  },
  'speak-booth': {
    bg: 'bg-[#FFF0F3]',
    fg: 'text-[#E86D75]',
    activeBg: 'bg-[#FF9B9F] text-white',
  },
  'event-gallery': {
    bg: 'bg-[#EEF5FF]',
    fg: 'text-[#558CE0]',
    activeBg: 'bg-[#78B7FF] text-white',
  },
  'streak-arena': {
    bg: 'bg-[#FFF1E8]',
    fg: 'text-[#DE8252]',
    activeBg: 'bg-[#FF9B9F] text-white',
  },
  'circle-matches': {
    bg: 'bg-[#EDFAF5]',
    fg: 'text-[#379C7F]',
    activeBg: 'bg-[#379C7F] text-white',
  },
  announcements: {
    bg: 'bg-[#FFF0F3]',
    fg: 'text-[#D96D94]',
    activeBg: 'bg-[#F09CB9] text-white',
  },
  'national-core-committee': {
    bg: 'bg-[#EAE2FF]',
    fg: 'text-[#302747]',
    activeBg: 'bg-[#302747] text-white',
  },
  'startup-launch': {
    bg: 'bg-[#FFF1E8]',
    fg: 'text-[#8968E8]',
    activeBg: 'bg-gradient-to-br from-[#8968E8] to-[#FF9B9F] text-white',
  },
  'mind-nutrients': {
    bg: 'bg-[#F1ECFF]',
    fg: 'text-[#379C7F]',
    activeBg: 'bg-[#379C7F] text-white',
  },
  'impact-brand': {
    bg: 'bg-[#FFF0F3]',
    fg: 'text-[#8968E8]',
    activeBg: 'bg-gradient-to-br from-[#8968E8] to-[#F09CB9] text-white',
  },
};

export const NavigationItem: React.FC<NavigationItemProps> = ({
  item,
  collapsed,
  isActive,
  onSelect,
}) => {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const { playIconSound } = useIconSoundManager();

  const handleClick = () => {
    setClicked(true);
    playIconSound(item.id);
    window.setTimeout(() => setClicked(false), 220);
    onSelect?.();
  };

  return (
    <motion.div
      layout
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <NavLink
        to={item.path}
        data-cursor="nav"
        onClick={handleClick}
        aria-label={item.label}
        aria-current={isActive ? 'page' : undefined}
        className={`group relative flex min-h-[44px] items-center overflow-hidden rounded-2xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8968E8]/40 ${
          collapsed ? 'justify-center px-2 py-2' : 'gap-3 px-2.5 py-2'
        }`}
      >
        {/* Active ink pill */}
        {isActive && (
          <motion.span
            layoutId="activeNavIndicator"
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 rounded-xl bg-[#171815]"
          />
        )}

        {/* Hover soft tint for inactive items */}
        {!isActive && (
          <span className="absolute inset-0 rounded-xl border border-transparent transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[rgba(23,24,21,0.10)] group-hover:bg-[#F2EFE8]/80" />
        )}

        {/* Icon Container */}
        <motion.span
          animate={
            clicked
              ? { scale: [1, 0.84, 1.14, 1], rotate: [0, -8, 6, 0] }
              : { scale: 1, rotate: 0 }
          }
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
            isActive
              ? 'bg-white/15 text-white'
              : 'bg-[#F2EFE8] text-[#171815]/75 group-hover:bg-white group-hover:text-[#171815]'
          }`}
        >
          <AnimatedNavigationIcon
            id={item.id}
            hovered={hovered}
            active={isActive}
            clicked={clicked}
            size={17}
          />
        </motion.span>

        {/* Label & Badge */}
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex min-w-0 flex-1 items-center justify-between gap-2"
          >
            <span
              className={`truncate text-[13px] transition-colors duration-200 ${
                isActive
                  ? 'font-medium text-white'
                  : 'font-medium text-[#77766F] group-hover:text-[#171815]'
              }`}
            >
              {item.label}
            </span>

            {item.badge && (
              <motion.span
                initial={{ scale: 0.7, opacity: 0 }}
                animate={
                  item.badge === 'Live'
                    ? { scale: [1, 1.08, 1], opacity: 1 }
                    : { scale: 1, opacity: 1 }
                }
                transition={
                  item.badge === 'Live'
                    ? { duration: 2.2, repeat: Infinity }
                    : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
                }
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                  isActive
                    ? 'bg-[#D5F078] text-[#171815]'
                    : 'bg-[#DCE8D5] text-[#171815]'
                }`}
              >
                {item.badge}
              </motion.span>
            )}
          </motion.div>
        )}
      </NavLink>

      {collapsed && (
        <NavigationTooltip
          visible={hovered}
          label={item.label}
          tagline={item.tagline}
        />
      )}
    </motion.div>
  );
};
