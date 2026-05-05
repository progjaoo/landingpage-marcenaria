import { motion } from 'framer-motion';
import { Ruler, Sparkles, Clock, Phone, Settings, ShieldCheck } from 'lucide-react';

const Positioning = () => {
  const benefits = [
    {
      icon: <Ruler className="text-brand-primary" />,
      title: "Leitura fiel do projeto",
      description: "Respeitamos cada milímetro e especificação do seu projeto autoral."
    },
    {
      icon: <Sparkles className="text-brand-primary" />,
      title: "Acabamento de alto padrão",
      description: "Materiais premium e execução artesanal para resultados impecáveis."
    },
    {
      icon: <Clock className="text-brand-primary" />,
      title: "Atenção a prazos",
      description: "Cronograma rigoroso para garantir a entrega conforme o planejado."
    },
    {
      icon: <Phone className="text-brand-primary" />,
      title: "Comunicação clara",
      description: "Suporte contínuo e transparente do orçamento à instalação final."
    },
    {
      icon: <Settings className="text-brand-primary" />,
      title: "Soluções sob medida",
      description: "Adaptação técnica inteligente para os desafios de cada ambiente."
    },
    {
      icon: <ShieldCheck className="text-brand-primary" />,
      title: "Suporte completo",
      description: "Acompanhamento técnico em todas as etapas da execução."
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-brand-primary uppercase tracking-widest text-sm font-bold mb-4">Posicionamento Estratégico</h2>
          <h3 className="text-3xl md:text-4xl text-brand-dark mb-6">
            Uma extensão técnica do seu escritório de arquitetura
          </h3>
          <p className="text-lg text-brand-dark opacity-70 leading-relaxed">
            Entendemos que o móvel planejado é a materialização do seu sonho ou do projeto do seu cliente. Por isso, a Trindade Engenharia e Serviços atua como uma parceira estratégica, garantindo que a execução técnica esteja à altura da sua criatividade.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 border border-gray-100 rounded-2xl hover:border-brand-primary transition-colors group"
            >
              <div className="mb-4 bg-brand-cream bg-opacity-30 w-12 h-12 flex items-center justify-center rounded-lg group-hover:bg-brand-primary group-hover:bg-opacity-10 transition-colors">
                {benefit.icon}
              </div>
              <h4 className="text-xl font-bold text-brand-dark mb-2">{benefit.title}</h4>
              <p className="text-brand-dark opacity-60 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Positioning;
