import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, User } from 'lucide-react';
import { NAV_DESTINATIONS } from '../config/navigation';
import { useSound } from '../controllers/SoundController';

interface TopBarProps {
  onOpenSearch: () => void;
  onOpenLogin: () => void;
  teamName: string | null;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenSearch,
  onOpenLogin,
  teamName,
}) => {
  const location = useLocation();
  const { playSound } = useSound();

  const current =
    NAV_DESTINATIONS.find((d) =>
      d.path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(d.path)
    ) ?? NAV_DESTINATIONS[0];

  return (
    <header className="sticky top-0 z-20 hidden items-center justify-between gap-4 border-b border-[rgba(23,24,21,0.10)] bg-[#FAF8F4]/90 px-8 py-3.5 backdrop-blur-md md:flex">
      {/* Left Brand + Breadcrumb */}
      <div className="inline-flex items-center gap-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#171815]" />
        <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-[#171815]">
          interactup
        </span>
        <span className="text-xs text-[#77766F]">/</span>
        <span className="text-xs font-medium text-[#77766F]">{current.label}</span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5">
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            playSound('modalOpen');
            onOpenSearch();
          }}
          className="inline-flex items-center gap-3 rounded-lg border border-[rgba(23,24,21,0.12)] bg-white px-3.5 py-1.5 text-xs font-medium text-[#77766F] transition-colors hover:border-[#171815]/30 hover:text-[#171815]"
        >
          <Search className="h-3.5 w-3.5 text-[#171815]" />
          <span>Quick Jump</span>
          <kbd className="rounded bg-[#F2EFE8] px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#171815]">
            Ctrl K
          </kbd>
        </motion.button>

        <div className="hidden items-center gap-2 rounded-lg border border-[rgba(23,24,21,0.10)] bg-[#F2EFE8]/80 px-3 py-1.5 lg:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3FB874]" />
          <span className="text-xs font-medium text-[#171815]">
            42 Chapters Live
          </span>
        </div>

        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            playSound('modalOpen');
            onOpenLogin();
          }}
          aria-label="Member profile"
          className="inline-flex items-center gap-2 rounded-lg border-[1.4px] border-[#171815] bg-transparent px-3 py-1.5 text-xs font-medium text-[#171815] transition-colors duration-200 hover:bg-[#171815] hover:text-[#FAF8F4]"
        >
          <User className="h-3.5 w-3.5" />
          <span>{teamName ?? 'Team Login'}</span>
        </motion.button>
      </div>
    </header>
  );
};
