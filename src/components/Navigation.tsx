import { useState, useEffect } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { FileText, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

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

  const NavLinks = () => (
    <>
      {navItems.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="text-foreground hover:text-primary transition-all hover:scale-105 animate-fade-in font-medium relative group"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {item.label}
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
        </a>
      ))}
      <a
        href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-foreground hover:text-primary transition-all hover:scale-105 animate-fade-in font-medium px-4 py-2 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/5"
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <FileText className="w-4 h-4" />
        Resume
      </a>
    </>
  );

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/95 backdrop-blur-md shadow-lg border-b border-border/50 py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto flex justify-between items-center px-4">
        <a
          href="#"
          className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent hover:scale-105 transition-all"
        >
          Anten Manuuel
        </a>

        <div className="flex items-center gap-4">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks />
          </div>

          <ThemeToggle />

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <button className="p-2 hover:bg-primary/10 rounded-lg text-foreground hover:text-primary transition-colors">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col space-y-4 mt-8">
                <NavLinks />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;