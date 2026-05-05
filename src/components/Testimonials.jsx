import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Mariana Lopes",
      role: "Arquiteta",
      content: "A Trindade é minha parceira de confiança há 5 anos. Eles conseguem executar exatamente o que eu desenho, sem surpresas negativas no dia da montagem.",
      company: "Mariana Lopes Arquitetura"
    },
    {
      name: "Ricardo Mendes",
      role: "Diretor Criativo",
      content: "O acabamento deles é o diferencial. Em projetos corporativos onde o detalhe faz toda a diferença para a marca, não arriscamos com outro fornecedor.",
      company: "Studio Casa Forma"
    },
    {
      name: "Ana Beatriz Rocha",
      role: "Cliente Residencial",
      content: "Fiz toda a minha casa com a Trindade. O atendimento foi impecável desde o orçamento até o pós-venda. Recomendo para quem busca qualidade de verdade.",
      company: "Residencial Itaim"
    }
  ];

  return (
    <section id="depoimentos" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-brand-dark mb-4">O que dizem sobre nós</h2>
          <p className="text-brand-dark opacity-60 italic">Placeholders para depoimentos reais de clientes</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-brand-cream bg-opacity-10 p-10 rounded-3xl border border-brand-cream border-opacity-50 relative group hover:bg-opacity-20 transition-all">
              <Quote className="absolute top-6 right-6 text-brand-primary opacity-20" size={48} />
              <div className="flex mb-6">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} size={16} className="text-brand-primary fill-brand-primary" />
                ))}
              </div>
              <p className="text-brand-dark opacity-80 mb-8 italic text-lg leading-relaxed">
                "{t.content}"
              </p>
              <div>
                <h4 className="font-bold text-brand-dark">{t.name}</h4>
                <p className="text-sm text-brand-primary font-medium">{t.role} • {t.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
