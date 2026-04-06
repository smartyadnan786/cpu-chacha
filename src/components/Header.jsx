import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/fcfs', label: 'FCFS' },
    { path: '/sjf', label: 'SJF' },
    { path: '/round-robin', label: 'Round Robin' },
    { path: '/simulator', label: 'Simulator' },
    { path: '/comparison', label: 'Comparison' }
  ];
  
  return (
    <header className="border-b bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <Cpu className="w-6 h-6 text-primary" />
            <span>CPU Scheduling</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
