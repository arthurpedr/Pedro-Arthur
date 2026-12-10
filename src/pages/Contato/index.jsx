
const contatos = [
  {
    numero: "01",
    titulo: "E-mail",
    descricao: "Vamos trocar uma ideia?",
    detalhe: "Entre em contato por e-mail.",
    link: "mailto:pedroporteiras@gmail.com",
    acao: "Enviar e-mail",
  },
  {
    numero: "02",
    titulo: "LinkedIn",
    descricao: "Vamos nos conectar.",
    detalhe: "Meu perfil profissional.",
    link: "https://www.linkedin.com/in/pedro-arthur-b75892396/",
    acao: "Visitar LinkedIn",
  },
  {
    numero: "03",
    titulo: "GitHub",
    descricao: "Conheça meus projetos.",
    detalhe: "Veja meus códigos e repositórios.",
    link: "https://github.com/arthurpedr",
    acao: "Visitar GitHub",
  },
  {
    numero: "04",
    titulo: "Instagram",
    descricao: "Prefere conversar diretamente?",
    detalhe: "Estou disponível para conversar.",
    link: "https://www.instagram.com/pedro_arthur_/",
    acao: "Enviar mensagem",
  },
];

export default function Contato() {
  return (
    <section
      id="contato"
      className="scroll-mt-20 bg-[#090c0b] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* CABEÇALHO */}
        <div className="mb-8 sm:mb-10">
          <span className="font-mono text-xs text-[#c5ff3d]">
            // contato
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Vamos conversar?
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-gray-400 sm:text-base">
            Tem um projeto em mente, uma oportunidade ou simplesmente
            quer trocar uma ideia? Escolha um dos canais abaixo.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

          {contatos.map((contato) => (
            <a
              key={contato.numero}
              href={contato.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 flex-col rounded-xl border border-white/10 bg-[#121715] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c5ff3d]/40 hover:bg-[#151b17] sm:p-6"
            >
              {/* NÚMERO */}
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#c5ff3d]">
                  {contato.numero}
                </span>

                <span className="text-xl text-gray-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#c5ff3d]">
                  ↗
                </span>
              </div>

              {/* INFORMAÇÕES */}
              <h3 className="mt-4 text-lg font-bold sm:text-xl">
                {contato.titulo}
              </h3>

              <p className="mt-2 text-sm text-white">
                {contato.descricao}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {contato.detalhe}
              </p>

              {/* AÇÃO */}
              <div className="mt-5 border-t border-white/10 pt-4">
                <span className="text-xs font-semibold text-[#c5ff3d]">
                  {contato.acao} →
                </span>
              </div>
            </a>
          ))}

        </div>

      </div>
    </section>
  );
}
