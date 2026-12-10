const stack = ["React", "Java", "Python", "C"];

const trajetoria = [
  { ano: "[2026]", marco: "[+2 Registros de Software]" },
  { ano: "[2025]", marco: "[Dev - Chonos web soluções]" },
  { ano: "[2024]", marco: "[Voluntário - projeto Carcara]" },
];

export default function Sobre() {
  return (
    <section
      id="sobre"
      className="scroll-mt-20 bg-[#090c0b] px-5 text-white sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-7xl">
        <span className="font-mono text-xs text-[#c5ff3d]">// sobre</span>

        {/* BANNER */}
        <div className="relative mt-4 md:mb-14">
          {/* fundo com brilho (separado para a foto poder sair da borda) */}
          {/* fundo: imagem do banner + overlay para manter o texto legível */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0d110f]">
            <img
              src="/banner.png"
              alt=""
              aria-hidden="true"
              onError={(e) => (e.currentTarget.style.display = "none")}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* escurece a imagem, mais forte onde está o texto */}
            <div className="absolute inset-0 bg-linear-to-r from-[#090c0b]/90 via-[#090c0b]/70 to-[#090c0b]/50" />

            {/* brilho verde (opcional, pode remover se a imagem já tiver cor) */}
            <div className="absolute -left-20 -top-24 size-80 rounded-full bg-[white]/15 blur-3xl" />
          </div>

          <div className="relative flex flex-col items-center gap-6 p-6 text-center sm:p-8 md:flex-row md:items-end md:gap-8 md:text-left lg:p-10">
            {/* FOTO */}
            <div className="size-32 shrink-0 overflow-hidden rounded-full border-4 border-[#090c0b] bg-[#c5ff3d] sm:size-36 md:translate-y-12 lg:size-44">
              <img
                src="/pedro-02.png"
                alt="Foto de Pedro Arthur"
                className="h-full w-full object-cover"
              />
            </div>

            {/* TEXTO */}
            <div className="min-w-0 flex-1 md:pt-12 md:pb-2">
              <p className="font-mono text-xs text-gray-400 sm:text-sm">
                Olá! Eu sou o Pedro, um
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Desenvolvedor <span className="text-[#c5ff3d]">Full Stack</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
                com <span className="text-[#c5ff3d]">paixão</span> por dar vida
                a interfaces e criar produtos digitais de verdade.
              </p>
            </div>
          </div>
        </div>

        {/* CONTEÚDO */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-0 md:grid-cols-5">
          {/* BIO + STACK */}
          <div className="rounded-xl border border-white/10 bg-[#121715] p-5 sm:p-6 md:col-span-3">
            <span className="font-mono text-xs text-gray-400">// bio</span>
            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Estudante de Ciência e Tecnologia na UFERSA. Atualmente estou
              expandindo meus conhecimentos em Java, Python e C, explorando
              também o desenvolvimento back-end e automações.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {stack.map((tech, index) => (
                <span
                  key={tech}
                  className={`rounded-full border px-3 py-1.5 font-mono text-xs ${
                    index === 0
                      ? "border-[#c5ff3d]/30 text-[#c5ff3d]"
                      : "border-white/10 text-gray-300"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* EXPERIÊNCIA */}
          <div className="rounded-xl border border-white/10 bg-[#121715] p-5 sm:p-6 md:col-span-2">
            <span className="font-mono text-xs text-gray-400">
              // experiência
            </span>
            <div className="mt-4 space-y-3">
              {trajetoria.map((item) => (
                <div
                  key={item.ano + item.marco}
                  className="flex flex-wrap items-start gap-x-3 gap-y-1 font-mono text-xs sm:text-sm"
                >
                  <span className="shrink-0 font-semibold text-[#c5ff3d]">
                    {item.ano}
                  </span>
                  <span className="wrap-break-words text-gray-200">
                    {item.marco}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CONVITE */}
          <a
            href="#contato"
            className="group flex flex-col items-start justify-between gap-4 rounded-xl bg-[#c5ff3d] p-5 text-[#090c0b] transition duration-300 hover:bg-[#b7f52f] sm:flex-row sm:items-center sm:p-6 md:col-span-5"
          >
            <div>
              <h3 className="text-xl font-bold sm:text-2xl">
                Vamos conversar?
              </h3>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-black/70">
                Tenho interesse em novos projetos, oportunidades e conexões.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-lg bg-[#090c0b] px-4 py-2.5 text-sm font-bold text-[#c5ff3d] transition group-hover:bg-[#1a1f1d] hover:scale-105 duration-300">
              Entrar em contato →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
