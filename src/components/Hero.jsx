import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-cream bg-opacity-20">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-dark opacity-[0.02] -skew-x-12 translate-x-1/4" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-brand-dark leading-tight mb-6">
            Marcenaria sob medida para projetos que exigem <span className="text-brand-primary italic font-serif">excelência</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-dark opacity-80 mb-8 max-w-lg leading-relaxed">
            A Trindade Engenharia e Serviços transforma projetos autorais em ambientes funcionais, sofisticados e bem executados.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="bg-brand-primary text-white px-8 py-4 rounded-full text-center font-bold hover:scale-105 transition-transform shadow-xl"
            >
              Solicitar Orçamento
            </a>
            <a
              href="#portfolio"
              className="border-2 border-brand-dark text-brand-dark px-8 py-4 rounded-full text-center font-bold hover:bg-brand-dark hover:text-white transition-all"
            >
              Ver Portfólio
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
            <img
              src="https://images.unsplash.com/photo-1556912177-c540332ad66a?auto=format&fit=crop&q=80&w=1000"
              alt="Ambiente planejado de alto padrão"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Accent badge */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border-l-4 border-brand-primary hidden md:block">
            <p className="text-brand-dark font-bold text-xl">15+ Anos</p>
            <p className="text-sm opacity-60">de precisão técnica</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
