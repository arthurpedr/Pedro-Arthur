
export default function Home() {
  const stack = ["React", "Java", "Python", "C"];

  return (
    <main
      id="home"
      className="scroll-mt-20 bg-[#090c0b] px-5 pb-15 text-white sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* Hero */}
        <section className="grid min-h-125 grid-cols-1 items-center gap-10 border-b border-white/10 py-14 sm:py-16 md:min-h-140 md:grid-cols-2 md:gap-8 lg:gap-16 lg:py-20">

          {/* Apresentação */}
          <div className="min-w-0">

            <span className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-medium text-[#c5ff3d] sm:text-xs">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c5ff3d]" />
              Desenvolvedor Full Stack
            </span>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Código limpo.
              <br />
              <span className="text-[#c5ff3d]">Produto</span> que
              <br />
              funciona.
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-gray-400 sm:text-base">
              Sou Pedro Arthur, desenvolvedor Full-Stack e estudante
              universitário. Transformo ideias em soluções digitais,
              unindo criatividade, lógica de programação e tecnologia
              para desenvolver aplicações funcionais.
            </p>

            {/* Botões */}
            <div className="mt-7 flex flex-wrap gap-3">

              <a
                href="#projetos"
                className="inline-flex items-center justify-center rounded-lg bg-[#c5ff3d] px-5 py-3 text-xs font-bold text-black transition duration-200 hover:bg-[#b0ed2b] hover:shadow-[0_0_20px_rgba(197,255,61,0.12)] sm:text-sm"
              >
                Ver projetos →
              </a>

              <a
                href="#contato"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-xs font-semibold text-white transition duration-200 hover:border-[#c5ff3d] hover:text-[#c5ff3d] sm:text-sm"
              >
                Falar comigo
              </a>

            </div>
          </div>

          {/* Card de código */}
          <div className="w-full min-w-0">

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121715] shadow-2xl shadow-black/20">

              {/* Barra superior */}
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">

                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />

                <span className="ml-2 truncate font-mono text-[10px] text-gray-500 sm:text-xs">
                  Portfolio.jsx
                </span>

              </div>

              {/* Código */}
              <div className="overflow-x-auto p-4 sm:p-6">

                <pre className="min-w-max font-mono text-[10px] leading-[2.2] sm:text-xs">
                  <code>
                    <span className="text-gray-400">const</span>{" "}
                    <span className="text-[#c5ff3d]">Dev</span>{" "}
                    <span className="text-white">= {"{"}</span>
                    {"\n"}
                    {"  "}nome: <span className="text-[#c5ff3d]">"Pedro Arthur"</span>,
                    {"\n"}
                    {"  "}foco: <span className="text-[#c5ff3d]">"Full Stack"</span>,
                    {"\n"}
                    {"  "}front: <span className="text-[#c5ff3d]">"React"</span>,
                    {"\n"}
                    {"  "}back: <span className="text-[#c5ff3d]">["Java", "Python", "C"]</span>,
                    {"\n"}
                    {"  "}ativo: <span className="text-[#c5ff3d]">true</span>,
                    {"\n"}
                    <span className="text-white">{"};"}</span>
                  </code>
                </pre>

              </div>
            </div>
          </div>

        </section>

        {/* Stack */}
        <section className="flex flex-wrap items-center gap-2.5 py-6 sm:gap-3 sm:py-7">

          <span className="mr-1 font-mono text-[10px] text-gray-500 sm:text-xs">
            // stack
          </span>

          {stack.map((tech, index) => (
            <span
              key={tech}
              className={`rounded-full border px-3 py-1.5 text-[10px] transition sm:text-xs ${
                index === 0
                  ? "border-[#c5ff3d]/30 text-[#c5ff3d]"
                  : "border-white/10 text-gray-300 hover:border-white/25"
              }`}
            >
              {tech}
            </span>
          ))}

        </section>

      </div>
    </main>
  );
}
