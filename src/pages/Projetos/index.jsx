
const projetos = [
  {
    numero: "01",
    categoria: "front-end",
    titulo: "Site do Lisa",
    descricao:
      "Landing page do Laboratorio de Inovaçao em Software e Automação.",
    tecnologias: ["React", "Tailwind"],
    imagem: "./Lisa.png",
    link: "https://lisa.ufersa.dev.br",
  },
  {
    numero: "02",
    categoria: "front-end",
    titulo: "Escalonador por Loteria",
    descricao:
      "Sistema que simula o sorteio de uma loteria para mostrar como um escalonador por loteria funciona.",
    tecnologias: ["React", "Tailwind", "JavaScript"],
    imagem: "./Sistemadeescalonamento.png",
    link: "https://escalonamento-por-loteria.vercel.app",
  },
  {
    numero: "03",
    categoria: "front-end",
    titulo: "em breve",
    descricao:
      "...",
    tecnologias: ["React", "Tailwind", "Firebase"],
    imagem: "/projetos/nits.png",
    link: "#",
  },
  {
    numero: "04",
    categoria: "Full Stack",
    titulo: "em breve",
    descricao:
      "...",
    tecnologias: ["Java", "POO", "SQLite"],
    imagem: "/projetos/estacionamento.png",
    link: "#",
  },
  {
    numero: "05",
    categoria: "Full Stack",
    titulo: "em breve",
    descricao:
      "...",
    tecnologias: ["Python", "CLI", "Vídeo"],
    imagem: "/projetos/cortador.png",
    link: "#",
  },
  {
    numero: "06",
    categoria: "Full Stack",
    titulo: "em breve",
    descricao:
      "...",
    tecnologias: ["React", "Tailwind", "Framer Motion"],
    imagem: "/projetos/portfolio.png",
    link: "#",
  },
];

export default function Projetos() {
  return (
    <section
      id="projetos"
      className="scroll-mt-20 bg-[#090c0b] px-5 py-15 text-white sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* CABEÇALHO */}
        <div className="mb-10 sm:mb-12">
          <span className="font-mono text-xs text-[#c5ff3d]">// projetos</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Ideias que viram <span className="text-[#c5ff3d]">soluções.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Aplicações web, sistemas e experiências digitais desenvolvidas do
            front-end ao back-end.
          </p>
        </div>

        {/* GRID: colunas se ajustam sozinhas (1, 2 ou 3) */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,350px),1fr))] gap-4 lg:gap-6">
          {projetos.map((projeto) => (
            <article
              key={projeto.numero}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121715] transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-1 hover:border-[#c5ff3d]/40"
            >
              {/* IMAGEM */}
              <div className="relative aspect-video overflow-hidden bg-[#1a211d]">
                {/* número fica atrás: só aparece se a imagem falhar */}
                <span className="absolute inset-0 flex items-center justify-center font-mono text-4xl font-bold text-[#c5ff3d]/30">
                  {projeto.numero}
                </span>
                <img
                  src={projeto.imagem}
                  alt={`Prévia do projeto ${projeto.titulo}`}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-[#090c0b]/80 px-3 py-1 font-mono text-[11px] text-[#c5ff3d] backdrop-blur">
                  {projeto.categoria}
                </span>
              </div>

              {/* CONTEÚDO */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg font-bold leading-snug sm:text-xl">
                  {projeto.titulo}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">
                  {projeto.descricao}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {projeto.tecnologias.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-gray-300 transition group-hover:border-[#c5ff3d]/20 sm:text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={projeto.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex min-h-11 items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-gray-300 transition hover:text-[#c5ff3d]"
                >
                  <span>Explorar projeto</span>
                  <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                    ➚
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
