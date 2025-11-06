import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    position: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulação de envio
    toast.success('Solicitação enviada com sucesso! Entraremos em contato em breve.');
    
    // Limpar formulário
    setFormData({
      name: '',
      company: '',
      position: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="py-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-white mb-4" style={{ fontSize: '3rem', fontWeight: 700 }}>
            Entre em contato
          </h1>
          <p className="text-white opacity-90 max-w-3xl mx-auto" style={{ fontSize: '1.25rem' }}>
            Solicite uma demonstração gratuita ou tire suas dúvidas. Estamos prontos para ajudar.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-[#F7FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Formulário */}
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <h2 className="text-[#0F1724] mb-6" style={{ fontSize: '2rem', fontWeight: 700 }}>
                Solicitar demonstração
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Nome completo *</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-1"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <Label htmlFor="company">Empresa *</Label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="mt-1"
                    placeholder="Nome da empresa"
                  />
                </div>

                <div>
                  <Label htmlFor="position">Cargo</Label>
                  <Input
                    id="position"
                    name="position"
                    type="text"
                    value={formData.position}
                    onChange={handleChange}
                    className="mt-1"
                    placeholder="Seu cargo na empresa"
                  />
                </div>

                <div>
                  <Label htmlFor="email">E-mail *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-1"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Telefone *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="mt-1"
                    placeholder="(00) 00000-0000"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="mt-1"
                    rows={4}
                    placeholder="Conte-nos sobre suas necessidades..."
                  />
                </div>

                <Button type="submit" className="w-full h-12 bg-[#1E90D7] hover:bg-[#1E90D7]/90">
                  Enviar solicitação
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>

            {/* Informações de contato */}
            <div className="space-y-8">
              <div>
                <h2 className="text-[#0F1724] mb-6" style={{ fontSize: '2rem', fontWeight: 700 }}>
                  Outras formas de contato
                </h2>
                <p className="text-[#0F1724] opacity-70 mb-8">
                  Escolha o canal que preferir para falar conosco. Nossa equipe está pronta para atendê-lo.
                </p>
              </div>

              {/* Cards de contato */}
              <div className="space-y-4">
                <a
                  href="mailto:contato@sylog.com.br"
                  className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7] flex-shrink-0">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#0F1724] mb-1" style={{ fontWeight: 600 }}>
                      E-mail
                    </h3>
                    <p className="text-[#1E90D7]">
                      contato@sylog.com.br
                    </p>
                    <p className="text-[#0F1724] opacity-70 mt-1">
                      Respondemos em até 24 horas
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+5534999999999"
                  className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7] flex-shrink-0">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#0F1724] mb-1" style={{ fontWeight: 600 }}>
                      Telefone
                    </h3>
                    <p className="text-[#1E90D7]">
                      (34) 99999-9999
                    </p>
                    <p className="text-[#0F1724] opacity-70 mt-1">
                      Seg a Sex, 8h às 18h
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/5534999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#25D366] to-[#128C7E] flex-shrink-0">
                    <MessageCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#0F1724] mb-1" style={{ fontWeight: 600 }}>
                      WhatsApp
                    </h3>
                    <p className="text-[#25D366]">
                      Iniciar conversa
                    </p>
                    <p className="text-[#0F1724] opacity-70 mt-1">
                      Atendimento rápido e direto
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7] flex-shrink-0">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#0F1724] mb-1" style={{ fontWeight: 600 }}>
                      Localização
                    </h3>
                    <p className="text-[#0F1724] opacity-70">
                      Uberlândia - Minas Gerais<br />
                      Brasil
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA WhatsApp */}
              <div className="bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-xl p-8 text-center text-white">
                <h3 className="mb-2" style={{ fontWeight: 600, fontSize: '1.5rem' }}>
                  Precisa de ajuda agora?
                </h3>
                <p className="mb-6 opacity-90">
                  Fale diretamente com nosso time via WhatsApp
                </p>
                <a href="https://wa.me/5534999999999" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-white text-[#25D366] hover:bg-gray-100 h-12 px-8">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Abrir WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
