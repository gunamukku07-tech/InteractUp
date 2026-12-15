import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { NAV_DESTINATIONS, NAV_SECTIONS } from '../config/navigation';
import { useSound } from '../controllers/SoundController';
import { AudioControlPanel } from './AudioControlPanel';
import { BrandEmblem } from './BrandEmblem';
import { AnimatedActionIcon } from './icons/AnimatedActionIcon';
import { NavigationItem } from './NavigationItem';

interface GlobalSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenLogin: () => void;
  teamName: string | null;
}

export const GlobalSidebar: React.FC<GlobalSidebarProps> = ({
  collapsed,
  onToggleCollapse,
  onOpenLogin,
  teamName,
}) => {
  const location = useLocation();
  const { playSound } = useSound();

  const handleCollapseToggle = () => {
    playSound(collapsed ? 'sidebarOpen' : 'sidebarClose');
    onToggleCollapse();
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 84 : 276 }}
      transition={{ type: 'spring', stiffness: 280, damping: 30 }}
      aria-label="Global Navigation Sidebar"
      className="relative z-30 hidden h-screen shrink-0 flex-col border-r border-[rgba(23,24,21,0.10)] bg-[#FAF8F4] md:flex"
    >
      {/* Brand Header */}
      <div
        className={`flex items-center border-b border-[var(--border-subtle)] py-4 ${
          collapsed ? 'flex-col gap-3 px-3' : 'justify-between px-4'
        }`}
      >
        <BrandEmblem collapsed={collapsed} size="md" />

        <motion.button
          type="button"
          onClick={handleCollapseToggle}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] shadow-xs transition-colors hover:border-[var(--border-active)] hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/40"
        >
          {collapsed ? (
            <AnimatedActionIcon kind="expand" size={16} />
          ) : (
            <AnimatedActionIcon kind="collapse" size={16} />
          )}
        </motion.button>
      </div>

      {/* Scrollable Navigation Items */}
      <nav className="flex-1 space-y-5 overflow-y-auto overflow-x-visible px-3 py-4">
        {NAV_SECTIONS.map((section) => {
          const items = NAV_DESTINATIONS.filter(
            (dest) => dest.section === section.key
          );
          return (
            <div key={section.key} className="space-y-1">
              {!collapsed ? (
                <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]/80">
                  {section.title}
                </p>
              ) : (
                <div
                  aria-hidden="true"
                  className="mx-auto my-2 h-px w-6 bg-[var(--border-subtle)]"
                />
              )}

              <div className="space-y-1">
                {items.map((item) => {
                  const isActive =
                    item.path === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.path);

                  return (
                    <NavigationItem
                      key={item.id}
                      item={item}
                      collapsed={collapsed}
                      isActive={isActive}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Footer Controls */}
      <div className="space-y-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 p-3">
        {collapsed ? (
          <div className="flex flex-col items-center gap-2">
            <AudioControlPanel compact />
            <motion.button
              type="button"
              onClick={() => {
                playSound('modalOpen');
                onOpenLogin();
              }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Member Sign In"
              title="Member Sign In"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary)] transition-colors hover:border-[var(--border-active)] hover:bg-[var(--bg-secondary)]"
            >
              <AnimatedActionIcon kind="login" size={16} />
            </motion.button>
          </div>
        ) : (
          <>
            <AudioControlPanel />

            <div className="flex items-center gap-2 pt-0.5">
              <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#6558E8]/15 to-[#25BFC5]/20 text-[var(--accent-primary)]">
                  <User className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                    {teamName ?? 'Student Guest'}
                  </p>
                  <p className="truncate text-[10px] text-[var(--text-secondary)]">
                    {teamName ? 'Chapter Member' : 'Explore Mode'}
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                onClick={() => {
                  playSound('modalOpen');
                  onOpenLogin();
                }}
                whileHover={{ y: -1, scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Team Login"
                title="Team Login"
                className="flex h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg border-[1.4px] border-[#171815] bg-transparent px-3 text-xs font-medium text-[#171815] transition-colors duration-200 hover:bg-[#171815] hover:text-[#FAF8F4]"
              >
                <AnimatedActionIcon kind="login" size={14} />
                <span>Sign In</span>
              </motion.button>
            </div>
          </>
        )}
      </div>
    </motion.aside>
  );
};
