import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Portfolio = () => {
  const categories = ['Todos', 'Cozinhas', 'Dormitórios', 'Corporativo', 'Salas', 'Arquitetos'];
  const [activeCategory, setActiveCategory] = useState('Todos');

  const projects = [
    { id: 1, title: 'Cozinha Gourmet Anthracite', category: 'Cozinhas', img: 'https://images.unsplash.com/photo-1556911220-e15224bbafb0?q=80&w=800' },
    { id: 2, title: 'Suíte Master Minimalista', category: 'Dormitórios', img: 'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?q=80&w=800' },
    { id: 3, title: 'Escritório Advocacia Premium', category: 'Corporativo', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800' },
    { id: 4, title: 'Living Integrado em Carvalho', category: 'Salas', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800' },
    { id: 5, title: 'Projeto Arquiteta Mariana Lopes', category: 'Arquitetos', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800' },
    { id: 6, title: 'Cozinha com Ilha em Quartzo', category: 'Cozinhas', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=800' },
  ];

  const filteredProjects = activeCategory === 'Todos'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-brand-primary uppercase tracking-widest text-sm font-bold mb-4">Portfólio</h2>
            <h3 className="text-3xl md:text-4xl text-brand-dark">Projetos de impacto</h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-brand-cream bg-opacity-20 text-brand-dark hover:bg-brand-cream'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-2xl bg-gray-100 aspect-[4/3]"
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-brand-primary text-sm font-bold mb-2 uppercase tracking-widest">{project.category}</span>
                  <h4 className="text-white text-xl font-bold">{project.title}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <p className="text-brand-dark opacity-60 mb-8 italic">Nota: Imagens acima são representações de nosso padrão de qualidade.</p>
          <a
            href="#contato"
            className="inline-block bg-brand-dark text-white px-10 py-4 rounded-full font-bold hover:bg-brand-primary transition-colors shadow-lg"
          >
            Fale sobre seu projeto
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
