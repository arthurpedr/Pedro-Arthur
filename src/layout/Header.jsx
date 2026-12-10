
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Projetos", href: "#projetos" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#090c0b]/95 backdrop-blur-md">
      <nav className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-0">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="shrink-0 text-base font-bold tracking-tight text-white sm:text-lg"
        >
          Dev.<span className="text-[#c5ff3d]">Pedro</span>
        </a>

        {/* Navegação Desktop */}
        <div className="hidden items-center gap-6 text-sm text-gray-400 md:flex lg:gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-200 hover:text-[#c5ff3d]"
            >
              {link.label}
            </a>
          ))}

          <a
            href="/curriculo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#c5ff3d] px-5 py-2.5 text-xs font-bold text-black transition hover:bg-[#b0ed2b] hover:shadow-[0_0_20px_rgba(197,255,61,0.15)] hover:scale-105 duration-300"
          >
            Currículo
          </a>
        </div>

        {/* Botão Mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition hover:border-[#c5ff3d]/40 hover:text-[#c5ff3d] md:hidden"
        >
          {menuOpen ? (
            <X size={20} />
          ) : (
            <Menu size={20} />
          )}
        </button>

        {/* Menu Mobile */}
        <div
          className={`absolute left-0 top-full w-full overflow-hidden border-b border-white/10 bg-[#090c0b] transition-all duration-300 md:hidden ${
            menuOpen
              ? "visible max-h-80 opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 px-5 py-4 sm:px-8">

            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-white/5 hover:text-[#c5ff3d]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="/curriculo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-2 rounded-lg bg-[#c5ff3d] px-4 py-3 text-center text-sm font-bold text-black transition hover:bg-[#b0ed2b]"
            >
              Currículo
            </a>

          </div>
        </div>

      </nav>
    </header>
  );
}
