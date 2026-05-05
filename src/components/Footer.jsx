import { Camera, ArrowUp } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <img
              src="/assets/logo.png"
              alt="Trindade Logo"
              className="h-12 w-auto mb-6"
            />
            <p className="text-brand-dark opacity-70 mb-8 max-w-xs">
              Marcenaria de alto padrão focada em precisão técnica e parcerias estratégicas com arquitetos e designers.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-brand-cream bg-opacity-30 p-2 rounded-full text-brand-dark hover:bg-brand-primary hover:text-white transition-all">
                <Camera size={20} />
              </a>
              {/* Note: Social icons simplified due to library version constraints */}
              <a href="#" className="bg-brand-cream bg-opacity-30 p-2 rounded-full text-brand-dark hover:bg-brand-primary hover:text-white transition-all">
                <span className="font-bold text-xs">FB</span>
              </a>
              <a href="#" className="bg-brand-cream bg-opacity-30 p-2 rounded-full text-brand-dark hover:bg-brand-primary hover:text-white transition-all">
                <span className="font-bold text-xs">IN</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-brand-dark font-bold mb-6 uppercase tracking-wider text-sm">Links Rápidos</h4>
            <ul className="space-y-4 text-brand-dark opacity-70">
              <li><a href="#inicio" className="hover:text-brand-primary transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-brand-primary transition-colors">Sobre</a></li>
              <li><a href="#servicos" className="hover:text-brand-primary transition-colors">Serviços</a></li>
              <li><a href="#portfolio" className="hover:text-brand-primary transition-colors">Portfólio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-dark font-bold mb-6 uppercase tracking-wider text-sm">Serviços</h4>
            <ul className="space-y-4 text-brand-dark opacity-70">
              <li>Móveis Planejados</li>
              <li>Marcenaria Corporativa</li>
              <li>Cozinhas de Luxo</li>
              <li>Closets Inteligentes</li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-dark font-bold mb-6 uppercase tracking-wider text-sm">Contatos</h4>
            <ul className="space-y-4 text-brand-dark opacity-70">
              <li className="flex items-center space-x-3 text-sm">
                <span>Rua Exemplo, 123 — São Paulo, SP</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <span>contato@trindadeengenharia.com.br</span>
              </li>
              <li className="flex items-center space-x-3 text-sm font-bold">
                <span className="text-brand-primary">+55 11 99999-9999</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-dark opacity-50">
          <p>© {currentYear} Trindade Engenharia e Serviços. Todos os direitos reservados.</p>
          <a
            href="#inicio"
            className="flex items-center space-x-2 text-brand-primary font-bold hover:opacity-80 transition-opacity"
          >
            <span>Voltar ao topo</span>
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
