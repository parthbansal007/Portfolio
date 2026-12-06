const Footer = () => {
  return (
    <footer className="border-t border-border py-8 relative z-10 bg-background/50">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-text/60 text-sm">
          &copy; {new Date().getFullYear()} Parth Bansal. All rights reserved.
        </div>
        
        <div className="flex gap-6 text-sm text-text/60">
          <a target="_blank" href="https://www.linkedin.com/in/parth-bansal-397714322/" className="hover:text-accent transition-colors interactive">LinkedIn</a>
          <a target="_blank" href="https://github.com/parthbansal007" className="hover:text-accent transition-colors interactive">GitHub</a>
          <a target="_blank" href="https://codolio.com/profile/parth007" className="hover:text-accent transition-colors interactive">Codolio</a>
          <a target="_blank" href="https://www.instagram.com/parth_008.x/" className="hover:text-accent transition-colors interactive">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
