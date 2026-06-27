import logoSrc from "@/assets/images/logo.png";

export function Logo({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <a href="/" aria-label="KP Constructions home" className={"inline-flex items-center " + className}>
      <img 
        src={logoSrc} 
        alt="KP Constructions" 
        className={`h-12 w-auto object-contain transition-all duration-300 ${dark ? "brightness-0 invert" : ""}`} 
      />
    </a>
  );
}
