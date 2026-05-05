import { useState } from 'react';
import { Send, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Format WhatsApp message
    const message = `*Novo Orçamento - Trindade Engenharia*%0A%0A` +
      `*Nome:* ${formData.nome}%0A` +
      `*E-mail:* ${formData.email}%0A` +
      `*Telefone:* ${formData.telefone}%0A%0A` +
      `*Mensagem:* ${formData.mensagem}`;

    const whatsappUrl = `https://wa.me/5511999999999?text=${message}`;

    // Redirect
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contato" className="py-24 bg-brand-dark text-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-brand-primary uppercase tracking-widest text-sm font-bold mb-4">Contato</h2>
            <h3 className="text-3xl md:text-4xl mb-8 text-brand-cream leading-tight">
              Vamos construir algo <span className="italic">extraordinário</span> juntos?
            </h3>

            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-6">
                <div className="bg-brand-primary bg-opacity-20 p-3 rounded-lg">
                  <Phone className="text-brand-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-cream">WhatsApp</h4>
                  <p className="opacity-60">+55 11 99999-9999</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-brand-primary bg-opacity-20 p-3 rounded-lg">
                  <Mail className="text-brand-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-cream">E-mail</h4>
                  <p className="opacity-60">contato@trindadeengenharia.com.br</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-brand-primary bg-opacity-20 p-3 rounded-lg">
                  <MapPin className="text-brand-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-cream">Endereço</h4>
                  <p className="opacity-60">Rua Exemplo, 123 — São Paulo, SP</p>
                </div>
              </div>
            </div>

            <div className="bg-brand-coral bg-opacity-10 p-8 rounded-2xl border border-brand-coral border-opacity-20">
              <p className="font-medium text-brand-coral mb-2 flex items-center">
                <MessageCircle size={18} className="mr-2" />
                Dica técnica:
              </p>
              <p className="text-sm opacity-80 leading-relaxed">
                Para orçamentos mais precisos, anexe o link do seu projeto em PDF ou DWG no campo de mensagem.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl text-brand-dark shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nome" className="block text-sm font-bold mb-2">Nome Completo</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  required
                  placeholder="Seu nome ou nome do escritório"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                  value={formData.nome}
                  onChange={handleChange}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-bold mb-2">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="exemplo@email.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="telefone" className="block text-sm font-bold mb-2">Telefone / WhatsApp</label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    required
                    placeholder="(11) 99999-9999"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                    value={formData.telefone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="mensagem" className="block text-sm font-bold mb-2">Sua Mensagem</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows="4"
                  required
                  placeholder="Conte-nos um pouco sobre o projeto e prazos pretendidos..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all resize-none"
                  value={formData.mensagem}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-primary text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 hover:bg-brand-coral transition-colors shadow-lg shadow-brand-primary/20"
              >
                <Send size={18} />
                <span>Enviar para WhatsApp</span>
              </button>

              <p className="text-center text-xs opacity-50">
                Seus dados estão seguros e serão usados apenas para contato comercial.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
