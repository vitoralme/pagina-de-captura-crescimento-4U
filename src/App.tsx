import React from 'react';
import { Calendar, Clock, ArrowUp, Check, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import logoUrl from '../imagens/logo.png';
import bgDesktop from '../imagens/back-desktop.jpg';
import bgMobile from '../imagens/back-mobile.jpg';
export default function App() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className="min-h-screen font-sans text-white selection:bg-neon selection:text-black bg-onyx">
      {/* Hero Section */}
      <section className="relative min-h-[100svh] md:min-h-screen flex items-end md:items-center pt-[35vh] pb-8 md:pt-20 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Mobile gradient (top to bottom) */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-onyx/80 to-onyx z-10 md:hidden" />
          {/* Desktop gradients */}
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-onyx via-onyx/90 to-transparent z-10 w-1/3" />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-onyx via-onyx/50 to-transparent z-10" />
          <picture>
            <source media="(min-width: 768px)" srcSet={bgDesktop} />
            <img
              src={bgMobile}
              alt="Medical professional"
              className="absolute right-0 top-0 w-full md:w-[70%] h-[55vh] md:h-full object-cover object-top md:object-center"
            />
          </picture>
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.div variants={fadeUp} className="mb-6 md:mb-8">
              <img src={logoUrl} alt="Crescimento 4U Logo" className="h-10 md:h-14 object-contain" />
            </motion.div>

            <motion.div variants={fadeUp}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tighter text-white mb-4 md:mb-6 leading-[1.05]">
                Captação de <br />
                <span className="relative inline-block font-serif italic text-neon pr-4">
                  Pacientes
                  <svg className="absolute w-full -bottom-3 md:-bottom-6 left-0" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 10C50 2 150 2 198 10" stroke="#F59719" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-row flex-wrap items-center gap-x-4 gap-y-3 md:gap-8 mb-6 md:mb-12 mt-12">
              <div className="flex items-center gap-2 md:gap-3 text-white/80 font-light tracking-wide text-sm md:text-base ">
                <div className="p-1.5 md:p-2 rounded-full bg-white/5 border border-white/10">
                  <Calendar className="text-neon" size={16} />
                </div>
                <span>Dia 28/02/2026</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3 text-white/80 font-light tracking-wide text-sm md:text-base">
                <div className="p-1.5 md:p-2 rounded-full bg-white/5 border border-white/10">
                  <Clock className="text-neon" size={16} />
                </div>
                <span>Das 08H às 10H</span>
              </div>
              <div className="px-3 md:px-4 py-1 md:py-1.5 rounded-full border border-neon/30 text-neon text-[10px] md:text-xs font-medium tracking-widest uppercase bg-neon/5">
                Evento Ao Vivo
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <button className="group relative inline-flex items-center justify-center gap-4 bg-neon text-black font-medium text-sm tracking-widest uppercase py-4 md:py-5 px-10 rounded-full overflow-hidden transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(245,151,25,0.3)] w-full md:w-auto">
                <span className="relative z-10">Quero Participar</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-onyx py-20 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl lg:text-[3.5rem] font-light text-white mb-8 leading-tight">
              Você já investiu em tráfego pago e <br className="hidden md:block" />
              <span className="relative inline-block font-serif italic text-neon mt-2 md:mt-4">
                não teve retorno?
                <svg className="absolute w-full -bottom-4 md:-bottom-5 left-0" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10C50 2 150 2 198 10" stroke="#F59719" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Muitos médicos reclamam do perfil dos pacientes que chegam pela internet e relatam que tiveram <strong className="text-white font-medium">prejuízo financeiro</strong> ao investir nesse formato de captação.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Leads Section */}
      <section className="bg-onyx py-20 md:py-32 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="container mx-auto px-6 text-center max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-light text-white mb-16">
              Leads da internet chegam <span className="relative inline-block font-serif italic text-white/80 mt-2">
                perguntando:
                <svg className="absolute w-full -bottom-4 md:-bottom-5 left-0" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10C50 2 150 2 198 10" stroke="#F59719" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h2>

            <motion.div variants={fadeUp} className="flex flex-col md:flex-row justify-center gap-6 mb-16">
              {[
                { icon: "🤔", text: "Cobra consulta?" },
                { icon: "🤔", text: "Atende convênio?" },
                { icon: "🤔", text: "Qual valor do procedimento?" }
              ].map((lead, i) => (
                <div key={i} className="bg-glass border border-glass-border backdrop-blur-md rounded-full py-5 px-8 flex items-center justify-center gap-4 text-white/80 font-light tracking-wide hover:bg-white/5 transition-colors">
                  <span className="text-2xl">{lead.icon}</span>
                  <span>{lead.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.p variants={fadeUp} className="text-white/60 text-lg max-w-3xl mx-auto leading-relaxed font-light">
              Além disso, esses pacientes agendam e não comparecem. <br className="hidden md:block" />
              <strong className="text-white font-medium">A boa notícia é que existem outras formas de captar pacientes</strong> para sua clínica ou consultório.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Learning Section */}
      <section className="bg-white py-20 md:py-32 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[1px] bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="flex-1 text-center lg:text-left">
              <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-light text-black mb-10 leading-tight">
                Nessa aula <br />
                <span className="relative inline-block font-serif italic font-semibold text-black mt-2 mb-2">
                  você vai aprender
                  <svg className="absolute w-full -bottom-4 md:-bottom-5 left-0" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 10C50 2 150 2 198 10" stroke="#F59719" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span><br />
                tudo sobre:
              </motion.h2>
              <motion.div variants={fadeUp}>
                <button className="group relative inline-flex items-center justify-center gap-4 bg-neon text-black font-medium text-sm tracking-widest uppercase py-5 px-10 rounded-full overflow-hidden transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(245,151,25,0.4)] w-full md:w-auto">
                  <span className="relative z-10">Garantir Vaga por R$ 97</span>
                </button>
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="flex-1 w-full">
              <ul className="space-y-2">
                {[
                  'Como captar pacientes de forma ativa',
                  'Como fazer parcerias estratégicas',
                  'Como ser encontrado no google',
                  'Como pegar indicações'
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    variants={fadeUp}
                    className={`flex items-center gap-4 md:gap-6 p-4 md:p-6 rounded-2xl transition-colors border group ${index === 0
                      ? 'bg-black/5 border-black/5'
                      : 'hover:bg-black/5 border-transparent hover:border-black/5'
                      }`}
                  >
                    <div className={`bg-neon p-2.5 rounded-full text-black shadow-sm transition-transform shrink-0 ${index === 0 ? 'scale-110' : 'group-hover:scale-110'
                      }`}>
                      <Check size={18} strokeWidth={3} />
                    </div>
                    <span className={`text-base md:text-xl font-light transition-colors ${index === 0 ? 'text-black' : 'text-black/70 group-hover:text-black'
                      }`}>
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-onyx py-20 md:py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="relative max-w-4xl mx-auto rounded-[2.5rem] p-[1px] overflow-hidden group">
            {/* Animated Border */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] animate-[spin_10s_linear_infinite]" style={{ background: 'conic-gradient(from 0deg at 50% 50%, transparent 0%, transparent 75%, #F59719 100%)' }} />

            <div className="bg-onyx/95 border border-glass-border backdrop-blur-xl rounded-[2.5rem] px-6 py-12 md:p-20 text-center shadow-2xl relative z-10 h-full w-full">
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-light text-white mb-8">
                A Importância da <span className="relative inline-block font-serif italic text-neon mt-2">
                  Prospecção Ativa
                  <svg className="absolute w-full -bottom-4 md:-bottom-5 left-0" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 10C50 2 150 2 198 10" stroke="#F59719" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              </motion.h2>

              <motion.p variants={fadeUp} className="text-white/60 text-lg mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                Você pode ser muito bom tecnicamente, ter vários títulos, porém sem paciente todo seu investimento em cursos não é aproveitado.
              </motion.p>

              <motion.p variants={fadeUp} className="text-white text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
                Você vai aprender a prospectar seus pacientes de forma ativa, <br className="hidden md:block" />
                <span className="font-medium border-b border-neon/50 pb-1">sem investir nem 1 real em tráfego pago.</span>
              </motion.p>

              <motion.div variants={fadeUp} className="mb-12">
                <button className="group relative inline-flex items-center justify-center gap-4 bg-neon text-black font-medium text-sm tracking-widest uppercase py-5 px-12 rounded-full overflow-hidden transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(245,151,25,0.3)] w-full md:w-auto">
                  <span className="relative z-10">Garantir Minha Vaga Por R$ 97</span>
                  <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 text-white/60 font-light text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
                  <span className="uppercase tracking-wider text-xs font-medium">Evento Ao Vivo</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-neon/70" />
                  <span>Dia 28/02/2026</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-neon/70" />
                  <span>Das 08H às 10H</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-10 border-t border-black/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-black/50 font-light tracking-wide">
          <div className="text-center md:text-left flex flex-col md:flex-row items-center gap-2">
            <p className="font-bold text-black">Crescimento 4U</p>
            <span className="hidden md:inline"> – </span> Copyright © 2026 | Todos os direitos reservados.
          </div>

          <button onClick={scrollToTop} className="p-3 hover:bg-black/5 hover:text-black rounded-full transition-colors border border-transparent hover:border-black/10 text-black/50" aria-label="Voltar ao topo">
            <ArrowUp size={18} />
          </button>

          <div className="text-center md:text-right">
            Desenvolvido por <a href="https://www.behance.net/studioloopi" target="_blank" rel="noopener noreferrer" className="font-bold text-black/80 hover:text-black transition-colors cursor-pointer">Studio loopi</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
