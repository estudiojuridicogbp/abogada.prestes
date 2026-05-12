export default function GBPWebsite() {
  return (
    <div className="min-h-screen bg-black text-[#F5F1EC] font-sans">
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur border-b border-[#6F2232]">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="border border-[#8E3B52] px-5 py-2">
            <h1 className="text-2xl tracking-[0.4em] font-serif">GBP</h1>
            <p className="text-xs tracking-[0.3em] text-[#D6B8C2]">
              ESTUDIO JURÍDICO
            </p>
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-[#D6B8C2]">
            <a href="#inicio" className="hover:text-white transition">
              Inicio
            </a>
            <a href="#servicios" className="hover:text-white transition">
              Servicios
            </a>
            <a href="#honorarios" className="hover:text-white transition">
              Honorarios
            </a>
            <a href="#sobre" className="hover:text-white transition">
              Sobre mí
            </a>
            <a href="#contacto" className="hover:text-white transition">
              Contacto
            </a>
          </nav>

          <button className="bg-[#6F2232] hover:bg-[#8E3B52] transition px-5 py-3 rounded-xl text-sm font-medium shadow-lg">
            Solicitar consulta
          </button>
        </div>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="relative pt-40 pb-28 overflow-hidden bg-gradient-to-br from-black via-[#1A0D12] to-[#6F2232]"
      >
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,white,transparent_60%)]" />

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <div className="inline-block border border-[#D6B8C2]/50 px-6 py-3 mb-10">
            <p className="text-sm tracking-[0.3em] text-[#D6B8C2]">
              ESTUDIO JURÍDICO · DRA. PRESTES
            </p>
          </div>

          <h2 className="font-serif text-5xl md:text-7xl leading-tight mb-6">
            Asesoramiento Jurídico Integral
          </h2>

          <p className="text-[#D6B8C2] uppercase tracking-[0.25em] text-sm mb-8">
            Oberá · Misiones · Atención virtual personalizada
          </p>

          <p className="max-w-3xl mx-auto text-lg md:text-xl leading-9 text-[#E6DFDA] mb-12">
            Cada situación requiere análisis, estrategia y acompañamiento
            profesional comprometido. Atención jurídica clara, humana y
            personalizada.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button className="bg-[#6F2232] hover:bg-[#8E3B52] px-8 py-4 rounded-2xl transition shadow-xl">
              Solicitar consulta
            </button>

            <button className="border border-[#D6B8C2]/40 hover:border-[#D6B8C2] px-8 py-4 rounded-2xl transition">
              Conocer servicios
            </button>
          </div>
        </div>
      </section>

      {/* FRASE */}
      <section className="border-y border-[#6F2232]/50 py-14 bg-[#090909]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-serif italic text-2xl leading-10 text-[#E6DFDA]">
            “El derecho no consiste únicamente en conocer normas, sino en
            ejercer criterio, responsabilidad y compromiso humano.”
          </p>
        </div>
      </section>

      {/* DIFERENCIALES */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-6">
          {[
            {
              title: 'Atención personalizada',
              desc: 'Cada caso requiere análisis individual y acompañamiento responsable.',
            },
            {
              title: 'Comunicación clara',
              desc: 'Explicaciones simples, honestas y comprensibles.',
            },
            {
              title: 'Atención virtual',
              desc: 'Consultas flexibles adaptadas a tu comodidad.',
            },
            {
              title: 'Reserva profesional',
              desc: 'Consultas coordinadas mediante reserva previa.',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#121212] border border-[#6F2232]/40 rounded-3xl p-8 hover:border-[#8E3B52] transition"
            >
              <div className="w-12 h-12 rounded-full bg-[#6F2232]/20 mb-6" />
              <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
              <p className="text-[#CFC8C3] leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-28 bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <p className="uppercase tracking-[0.3em] text-[#D6B8C2] text-sm mb-4">
              Áreas de práctica
            </p>
            <h2 className="font-serif text-5xl mb-6">
              Servicios profesionales
            </h2>
            <p className="max-w-3xl mx-auto text-[#CFC8C3] leading-8 text-lg">
              Asistencia jurídica estratégica con enfoque humano y atención
              personalizada.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-[#141414] border border-[#6F2232]/40 rounded-3xl p-10">
              <h3 className="font-serif text-3xl mb-8 text-[#E9D5DD]">
                Derecho de Familia
              </h3>

              <ul className="space-y-4 text-[#D7D0CB] leading-7">
                <li>• Relaciones familiares</li>
                <li>• Filiación</li>
                <li>• Matrimonio</li>
                <li>• Uniones convivenciales</li>
                <li>• Responsabilidad parental</li>
                <li>• Obligaciones alimentarias</li>
                <li>• Sucesiones</li>
              </ul>
            </div>

            <div className="bg-[#141414] border border-[#6F2232]/40 rounded-3xl p-10">
              <h3 className="font-serif text-3xl mb-8 text-[#E9D5DD]">
                Derecho Laboral
              </h3>

              <ul className="space-y-4 text-[#D7D0CB] leading-7">
                <li>• Relaciones laborales</li>
                <li>• Despidos</li>
                <li>• Liquidaciones</li>
                <li>• Accidentes de trabajo</li>
                <li>• Contratos laborales</li>
                <li>• Conflictos laborales</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#1A0D12] to-[#6F2232] rounded-3xl p-10 shadow-2xl">
              <h3 className="font-serif text-3xl mb-8">
                Consulta Jurídica Virtual
              </h3>

              <ul className="space-y-4 leading-7 text-[#F5F1EC]">
                <li>• Análisis personalizado del caso</li>
                <li>• Orientación jurídica integral</li>
                <li>• Estrategia y próximos pasos</li>
                <li>• Atención flexible y confidencial</li>
              </ul>

              <div className="mt-10 border-t border-white/20 pt-8">
                <p className="leading-8 text-[#F1E9E5]">
                  La modalidad se adapta a vos: mensaje, llamada o el medio que
                  te resulte más cómodo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HONORARIOS */}
      <section id="honorarios" className="py-28 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-[#D6B8C2] text-sm mb-4">
              Transparencia profesional
            </p>
            <h2 className="font-serif text-5xl mb-6">Honorarios</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-[#8E3B52] rounded-3xl p-10 bg-[#121212]">
              <span className="text-sm uppercase tracking-[0.2em] text-[#D6B8C2]">
                Consulta inicial
              </span>
              <h3 className="text-5xl mt-6 mb-8 text-[#E9D5DD]">$40.000</h3>
              <ul className="space-y-4 text-[#D7D0CB]">
                <li>• Análisis del caso</li>
                <li>• Orientación jurídica</li>
                <li>• Atención personalizada</li>
                <li>• Reserva previa obligatoria</li>
              </ul>
            </div>

            <div className="border border-[#6F2232]/40 rounded-3xl p-10 bg-[#121212]">
              <span className="text-sm uppercase tracking-[0.2em] text-[#D6B8C2]">
                Derecho de Familia
              </span>
              <h3 className="text-4xl mt-6 mb-8 text-[#E9D5DD]">
                A convenir
              </h3>
              <p className="text-[#D7D0CB] leading-8">
                Honorarios establecidos según complejidad, tiempo y alcance del
                caso.
              </p>
            </div>

            <div className="border border-[#6F2232]/40 rounded-3xl p-10 bg-[#121212]">
              <span className="text-sm uppercase tracking-[0.2em] text-[#D6B8C2]">
                Derecho Laboral
              </span>
              <h3 className="text-4xl mt-6 mb-8 text-[#E9D5DD]">
                A convenir
              </h3>
              <p className="text-[#D7D0CB] leading-8">
                Honorarios informados previamente según características del
                proceso.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE MI */}
      <section id="sobre" className="py-28 bg-[#0C0C0C]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-[#151515] border border-[#6F2232]/40 rounded-[2rem] p-10 md:p-16 grid lg:grid-cols-[280px_1fr] gap-12 items-center">
            <div className="flex items-center justify-center">
              <div className="w-52 h-52 rounded-full border border-[#8E3B52] flex items-center justify-center bg-gradient-to-br from-[#1A0D12] to-black">
                <div className="text-center">
                  <h3 className="text-5xl font-serif tracking-[0.2em]">GBP</h3>
                  <p className="text-sm mt-4 tracking-[0.3em] text-[#D6B8C2]">
                    ABOGADA
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="uppercase tracking-[0.3em] text-[#D6B8C2] text-sm mb-5">
                Perfil profesional
              </p>

              <h2 className="font-serif text-5xl mb-8">Dra. Prestes</h2>

              <p className="text-[#D7D0CB] text-lg leading-9 mb-10">
                Trabajo cada caso de forma personalizada, priorizando claridad,
                estrategia y acompañamiento responsable durante todo el proceso.
                Mi objetivo es brindar asesoramiento jurídico profesional con
                compromiso humano y comunicación transparente.
              </p>

              <div className="flex flex-wrap gap-4">
                {[
                  'Derecho de Familia',
                  'Derecho Laboral',
                  'Atención virtual',
                  'Estudio personalizado',
                ].map((tag, index) => (
                  <span
                    key={index}
                    className="px-5 py-3 rounded-full border border-[#8E3B52] text-sm text-[#E9D5DD]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-28 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-[#D6B8C2] text-sm mb-4">
              Consultas
            </p>
            <h2 className="font-serif text-5xl mb-6">
              Solicitá tu consulta
            </h2>
            <p className="max-w-3xl mx-auto text-[#CFC8C3] text-lg leading-8">
              Cada consulta requiere análisis previo y atención personalizada.
              Las consultas se coordinan mediante reserva confirmada.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            <div className="bg-[#121212] border border-[#6F2232]/40 rounded-3xl p-10">
              <h3 className="font-serif text-3xl mb-8">Reserva de consulta</h3>

              <div className="space-y-6 text-[#D7D0CB] leading-8">
                <p>
                  ✔ Atención personalizada y confidencial
                </p>
                <p>
                  ✔ Modalidad virtual flexible
                </p>
                <p>
                  ✔ Turno confirmado mediante pago anticipado
                </p>
              </div>

              <div className="mt-10 border-t border-[#6F2232]/40 pt-8">
                <h4 className="text-xl mb-5 text-[#E9D5DD]">
                  Formas de pago
                </h4>

                <ul className="space-y-4 text-[#D7D0CB]">
                  <li>• Transferencia bancaria</li>
                  <li>• Mercado Pago</li>
                  <li>• Alias o CVU</li>
                </ul>
              </div>
            </div>

            <div className="bg-[#121212] border border-[#6F2232]/40 rounded-3xl p-10">
              <form className="space-y-6">
                <input
                  type="text"
                  placeholder="Nombre completo"
                  className="w-full bg-black border border-[#6F2232]/40 rounded-2xl px-5 py-4 outline-none focus:border-[#8E3B52]"
                />

                <input
                  type="email"
                  placeholder="Correo electrónico"
                  className="w-full bg-black border border-[#6F2232]/40 rounded-2xl px-5 py-4 outline-none focus:border-[#8E3B52]"
                />

                <select className="w-full bg-black border border-[#6F2232]/40 rounded-2xl px-5 py-4 outline-none focus:border-[#8E3B52] text-[#D7D0CB]">
                  <option>Seleccioná un área jurídica</option>
                  <option>Derecho de Familia</option>
                  <option>Derecho Laboral</option>
                  <option>Consulta jurídica virtual</option>
                </select>

                <textarea
                  rows="6"
                  placeholder="Contá brevemente tu situación"
                  className="w-full bg-black border border-[#6F2232]/40 rounded-2xl px-5 py-4 outline-none focus:border-[#8E3B52]"
                />

                <button className="w-full bg-[#6F2232] hover:bg-[#8E3B52] transition py-5 rounded-2xl text-lg shadow-xl">
                  Continuar al pago
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#6F2232]/40 py-12 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="font-serif text-3xl tracking-[0.3em]">GBP</h3>
            <p className="text-[#D6B8C2] mt-3">
              Dra. Prestes · Abogada · Oberá · Misiones
            </p>
          </div>

          <div className="text-center text-[#CFC8C3] leading-8">
            <p>WhatsApp: 3755 633079</p>
            <p>abogada.prestes@gmail.com</p>
          </div>

          <div className="text-[#D6B8C2] uppercase tracking-[0.25em] text-sm text-center lg:text-right">
            Seriedad · Compromiso · Confianza
          </div>
        </div>
      </footer>
    </div>
  )
}
