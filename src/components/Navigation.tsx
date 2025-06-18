import { useState, useEffect } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { FileText, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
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
      {navItems.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className={`text-medium-contrast hover:text-primary transition-all duration-200 font-medium relative group ${
            mobile ? 'block py-3 px-4 rounded-xl hover:bg-accent' : ''
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {item.label}
          {!mobile && (
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
          )}
        </a>
      ))}
      <Button asChild className="btn-primary">
        <a
          href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <FileText className="w-4 h-4 mr-2" />
          Resume
        </a>
      </Button>
    </>
  );

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass border-b border-white/20 dark:border-slate-700/50 py-4' 
          : 'bg-transparent py-6'
      }`}>
        <div className="container-padding">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a
              href="#"
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover-scale focus-ring rounded-lg"
            >
              Anten Manuuel
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <NavLinks />
            </div>

            {/* Mobile Menu Button & Theme Toggle */}
            <div className="flex items-center gap-4">
              <ThemeToggle />
              
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden focus-ring"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed top-0 right-0 h-full w-80 max-w-[80vw] glass border-l border-white/20 dark:border-slate-700/50 p-6 pt-24">
            <div className="flex flex-col space-y-4">
              <NavLinks mobile />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;