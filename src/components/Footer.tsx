import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-brand-beige/70 py-10 text-center text-sm border-t-4 border-brand-gold">
      <div className="max-w-5xl mx-auto px-4 flex flex-col items-center">
        <img
          src="/skillizee-logo.png"
          alt="SkilliZee"
          className="h-8 mb-6 brightness-0 invert opacity-80"
        />
        <p className="mb-4">
          Speak Smart Lab by <a href="https://skillizee.io" className="text-brand-gold font-bold hover:underline">SkilliZee</a>. 
          Empowering the next generation of leaders.
        </p>
        <div className="flex gap-4 justify-center">
          <a href="https://skillizee.io/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
          <span>�</span>
          <a href="https://skillizee.io/terms" className="hover:text-white transition-colors">Terms of Use</a>
          <span>�</span>
          <a href="mailto:support@skillizee.io" className="hover:text-white transition-colors">Contact Support</a>
        </div>
        <p className="mt-6 text-xs bg-brand-black/20 p-2 rounded inline-block">
          � {new Date().getFullYear()} SkilliZee. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
