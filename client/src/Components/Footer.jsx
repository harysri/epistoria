import React from "react";
import { Sparkles, Heart, Github, User } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-slate-950 border-t border-white/10 py-6 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Branding Section */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white">
              <Sparkles size={12} />
            </div>
            <span className="text-sm font-semibold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Epistoria
            </span>
            <div className="hidden md:block h-4 w-px bg-white/10 mx-3"></div>
            <p className="text-xs text-slate-500 hidden md:block">
              AI Story Generation
            </p>
          </div>

          {/* Copyright and Info */}
          <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
            <p className="text-xs text-slate-500">
              © {currentYear} Epistoria AI
            </p>
            <div className="hidden md:block h-4 w-px bg-white/10"></div>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <Heart className="w-3 h-3 text-purple-500/60" />
              <span>Crafted with imagination</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex items-center gap-4 text-xs">
            <a
              href="https://github.com/harysri/epistoria"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-purple-400 transition-colors flex items-center gap-1"
            >
              <Github className="w-3 h-3" />
              <span>Docs</span>
            </a>
            <div className="h-4 w-px bg-white/10"></div>
            <a
              href="https://github.com/harysri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-purple-400 transition-colors flex items-center gap-1"
            >
              <User className="w-3 h-3" />
              <span>Author</span>
            </a>
            <div className="h-4 w-px bg-white/10"></div>
            <a
              href="https://github.com/harysri/epistoria/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-purple-400 transition-colors flex items-center gap-1"
            >
              Support
            </a>
          </div>
        </div>

        {/* Version Info (Subtle) */}
        <div className="text-center mt-4">
          <span className="text-[10px] text-slate-600 uppercase tracking-widest">
            v1.0 • Enterprise Grade Security
          </span>
        </div>
      </div>

      {/* Subtle Background Effects */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-20 bg-purple-600/5 blur-[60px] pointer-events-none"></div>
    </footer>
  );
};

export default Footer;
