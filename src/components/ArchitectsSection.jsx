const ArchitectsSection = () => {
  return (
    <section className="py-24 bg-brand-cream bg-opacity-30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1503387762-592dea58ef21?q=80&w=600" alt="Plantas técnicas" className="rounded-2xl shadow-lg" />
                <img src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=600" alt="Obra em andamento" className="rounded-2xl shadow-lg" />
              </div>
              <div className="pt-8 space-y-4">
                <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=600" alt="Detalhe de marcenaria" className="rounded-2xl shadow-lg" />
                <img src="https://images.unsplash.com/photo-1534349762230-e0cadf78f5db?q=80&w=600" alt="Render vs Realidade" className="rounded-2xl shadow-lg" />
              </div>
            </div>
            {/* Absolute element */}
            <div className="absolute -z-10 -top-12 -left-12 w-64 h-64 border-2 border-brand-primary border-dashed rounded-full opacity-20 animate-spin-slow" />
          </div>

          <div>
            <h2 className="text-brand-primary uppercase tracking-widest text-sm font-bold mb-4 italic">Exclusivo para profissionais</h2>
            <h3 className="text-3xl md:text-5xl text-brand-dark mb-8 leading-tight">
              Uma marcenaria parceira para <span className="text-brand-primary">arquitetos exigentes</span>
            </h3>
            <div className="space-y-6 text-lg text-brand-dark opacity-80 leading-relaxed">
              <p>
                Entendemos que o seu projeto é a sua assinatura. Por isso, na Trindade Engenharia e Serviços, não apenas executamos móveis; nós interpretamos conceitos e materializamos detalhes construtivos com precisão matemática.
              </p>
              <p>
                Respeitamos estética, medidas, materiais e a experiência final do seu cliente. Nossa equipe técnica fala a sua língua, facilitando a troca de informações e o acompanhamento do cronograma.
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  "Detalhamento técnico rigoroso",
                  "Consultoria em materiais e ferragens",
                  "Acompanhamento via WhatsApp com fotos",
                  "Montagem limpa e organizada"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-brand-primary rounded-full"></span>
                    <span className="font-bold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectsSection;
