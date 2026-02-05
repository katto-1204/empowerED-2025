import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowUp, Menu, Moon, Sun, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["hsla(var(--background), 0.25)", "hsla(var(--background), 0.7)"]
  );
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(10px)"]
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = storedTheme
      ? storedTheme === "dark"
      : prefersDark || document.documentElement.classList.contains("dark");

    document.documentElement.classList.toggle("dark", shouldUseDark);
    setIsDarkMode(shouldUseDark);
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDarkMode;
    document.documentElement.classList.toggle("dark", nextIsDark);
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    setIsDarkMode(nextIsDark);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "SDGs", href: "#sdg" },
    { label: "Organizations", href: "#organizations" },
    { label: "Activities", href: "#activities" },
    { label: "Timeline", href: "#timeline" },
  ];

  return (
    <>
      <motion.nav
        style={{ backgroundColor, backdropFilter: backdropBlur }}
        className={`fixed top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "left-1/2 -translate-x-1/2 mt-2 w-[92%] max-w-5xl rounded-full border border-border/40"
            : "left-0 right-0"
        }`}
      >
        <div className={`container-custom ${isScrolled ? "px-4 md:px-5" : ""} bg-background/30 backdrop-blur-xl ${isScrolled ? "rounded-full" : ""}`}>
          <div className={`flex items-center justify-between ${isScrolled ? "h-14 md:h-16" : "h-16 md:h-20"}`}>
            {/* Logo */}
            <motion.a
              href="#"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center"
              onClick={(event) => {
                event.preventDefault();
                setIsMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent("welcome:show"));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <img
                src="/assets/CET%20LOGOTYPE.png"
                alt="EmpowerED by CET"
                className="h-14 sm:h-16 md:h-40 lg:h-50 w-auto dark:hidden"
              />
              <img
                src="/assets/wCET%20LOGOTYPE.png"
                alt="EmpowerED by CET"
                className="h-14 sm:h-16 md:h-40 lg:h-50 w-auto hidden dark:block"
              />
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </motion.a>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <motion.a
                href="#cta"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="px-5 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Get Involved
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-foreground"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 md:hidden"
              >
                <div
                  className="absolute inset-0 bg-background/60 backdrop-blur-xl"
                  onClick={() => setIsMobileMenuOpen(false)}
                />
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-4 right-4 top-20 rounded-3xl border border-white/10 bg-background/70 backdrop-blur-2xl shadow-2xl p-6"
                >
                  <div className="space-y-4">
                    {navLinks.map((link, index) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * index }}
                        className="block text-lg font-semibold text-foreground/90 hover:text-foreground"
                      >
                        {link.label}
                      </motion.a>
                    ))}
                    <a
                      href="#cta"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="mt-4 block w-full text-center px-5 py-3 bg-primary text-primary-foreground rounded-full text-base font-semibold"
                    >
                      Get Involved
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Back to Top */}
      <button
        onClick={handleBackToTop}
        className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 ${
          showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5 mx-auto" />
      </button>
    </>
  );
};

export default Navbar;
