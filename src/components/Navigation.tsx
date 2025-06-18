import { useState, useEffect } from 'react';
import { FileText, Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Experience', href: '#work-experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const NavLinks = ({ mobile = false }) => (
    <>
      {navItems.map((item, index) => (
        <a
          key={item.label}
          href={item.href}
          className={`${
            mobile 
              ? 'block py-4 text-lg border-b border-border/20 last:border-b-0' 
              : 'relative py-2 px-4 rounded-xl'
          } text-foreground/80 hover:text-foreground transition-all duration-300 hover:scale-105 group`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {item.label}
          {!mobile && (
            <span className="absolute inset-0 rounded-xl bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-300 -z-10" />
          )}
        </a>
      ))}
      <a
        href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className={`${
          mobile 
            ? 'block py-4 text-lg' 
            : 'btn-secondary flex items-center gap-2'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <FileText className="w-4 h-4" />
        Resume
      </a>
    </>
  );

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/80 backdrop-blur-2xl border-b border-border/30 py-4' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 sm:px-8 lg:px-12">
          <a
            href="#"
            className="text-2xl font-bold gradient-text hover:scale-105 transition-transform duration-300"
          >
            Anten Manuuel
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            <NavLinks />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-3 rounded-xl bg-card/30 backdrop-blur-xl border border-border/30 hover:bg-card/50 transition-all duration-300"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
        isMobileMenuOpen 
          ? 'opacity-100 pointer-events-auto' 
          : 'opacity-0 pointer-events-none'
      }`}>
        <div className="absolute inset-0 bg-background/95 backdrop-blur-2xl" />
        <div className="relative h-full flex flex-col justify-center items-center px-8">
          <div className="w-full max-w-sm">
            <NavLinks mobile />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;