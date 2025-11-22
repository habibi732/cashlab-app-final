import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, DollarSign, Search, Clock, User } from 'lucide-react';
import { motion } from 'framer-motion';

const items = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/amount', icon: DollarSign, label: 'Send' }, // 👈 cambiado aquí
  { to: '/search', icon: Search, label: 'Search' },
  { to: '/activity', icon: Clock, label: 'Activity' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav" style={{ zIndex: 40 }}>
      <div className="max-w-md mx-auto flex justify-between items-center p-3">
        {items.map(it => {
          const Icon = it.icon;
          return (
            <NavLink
              key={it.to}
              to={it.to}
              end
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center text-center ${
                  isActive ? 'text-cashgreen' : 'text-gray-400'
                }`
              }
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Icon size={20} />
                <div className="text-xs mt-1">{it.label}</div>
              </motion.div>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
