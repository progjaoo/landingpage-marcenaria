import { Home, Briefcase, Utensils, BedDouble, Layout, PenTool } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Home size={32} />,
      title: "Móveis planejados residenciais",
      description: "Soluções completas para transformar sua casa em um refúgio de sofisticação."
    },
    {
      icon: <Briefcase size={32} />,
      title: "Marcenaria corporativa",
      description: "Ambientes de trabalho funcionais que transmitem a identidade da sua marca."
    },
    {
      icon: <Utensils size={32} />,
      title: "Cozinhas planejadas",
      description: "Design ergonômico com materiais resistentes à umidade e calor."
    },
    {
      icon: <BedDouble size={32} />,
      title: "Closets e dormitórios",
      description: "Organização inteligente e conforto térmico para seus momentos de descanso."
    },
    {
      icon: <Layout size={32} />,
      title: "Painéis, racks e home offices",
      description: "Sistemas de entretenimento e trabalho com fiação oculta e design clean."
    },
    {
      icon: <PenTool size={32} />,
      title: "Execução de projetos de arquitetos",
      description: "Parceria técnica para viabilizar projetos complexos com fidelidade total."
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-brand-cream bg-opacity-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-brand-dark mb-4">Nossas Especialidades</h2>
          <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          <p className="max-w-xl mx-auto text-brand-dark opacity-70">
            Oferecemos uma gama completa de serviços de marcenaria de alto padrão para todos os tipos de ambientes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-gray-50 flex flex-col items-center text-center group"
            >
              <div className="mb-6 text-brand-primary group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-brand-dark mb-3">{service.title}</h4>
              <p className="text-brand-dark opacity-60 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
