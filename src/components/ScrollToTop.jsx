import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Button
      onClick={scrollToTop}
      size="icon"
      className={`fixed bottom-10 right-10 z-50 rounded-full shadow-2xl transition-all duration-500 ease-in-out border-none
        ${visible 
          ? "opacity-100 translate-y-0" 
          : "opacity-0 translate-y-10 pointer-events-none"
        } 
        bg-[#232f3e] hover:bg-orange-500 text-white w-12 h-12`}
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-5 h-5 stroke-[2.5px]" />
    </Button>
  );
}