import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Features = () => {
  const features = [
    {
      title: "Execução sob medida",
      description: "Projetos 100% personalizados, sem módulos pré-definidos, adaptando-se perfeitamente ao espaço."
    },
    {
      title: "Acabamento premium",
      description: "Utilizamos as melhores ferragens e acabamentos do mercado para garantir durabilidade e luxo."
    },
    {
      title: "Parceria com arquitetos",
      description: "Fluxo de trabalho desenhado para facilitar a vida do profissional, com detalhamento técnico preciso."
    },
    {
      title: "Compromisso com prazo",
      description: "Gestão eficiente de produção para garantir que a montagem ocorra na data agendada."
    },
    {
      title: "Atendimento consultivo",
      description: "Auxiliamos na escolha de materiais e soluções técnicas que valorizam o projeto final."
    },
    {
      title: "Instalação cuidadosa",
      description: "Equipe própria, treinada para atuar em ambientes finalizados com o máximo de limpeza e cuidado."
    }
  ];

  return (
    <section className="py-24 bg-brand-dark text-white overflow-hidden relative">
      {/* Decorative background circle */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-primary opacity-10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl mb-6">Por que escolher a Trindade?</h2>
          <p className="text-brand-cream opacity-80">
            Nossa estrutura é focada em entregar não apenas móveis, mas uma experiência de tranquilidade para quem projeta e para quem habita.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white bg-opacity-5 p-8 rounded-2xl border border-white border-opacity-10 hover:bg-opacity-10 transition-all group"
            >
              <CheckCircle2 className="text-brand-primary mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h4 className="text-xl font-bold mb-3 text-brand-cream">{feature.title}</h4>
              <p className="text-white text-opacity-60 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
