import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Check, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Essencial',
      price: 'R$ 299',
      period: '/mês',
      description: 'Para pequenas empresas iniciando o controle digital',
      features: [
        'Até 3 usuários',
        'Registro digital de mercadorias',
        'Checklist de inspeção básico',
        'Até 500 registros/mês',
        'Relatórios em PDF',
        'Backup em nuvem',
        'Suporte por e-mail',
        '1 GB de armazenamento'
      ],
      highlight: false
    },
    {
      name: 'Profissional',
      price: 'R$ 599',
      period: '/mês',
      description: 'Ideal para operações médias com maior volume',
      features: [
        'Até 10 usuários',
        'Todas as funcionalidades do Essencial',
        'Checklist com fotos e vídeos',
        'Scanner de código de barras',
        'Registros ilimitados',
        'Relatórios avançados (PDF/CSV)',
        'Controle de fluxo de caixa',
        'Permissões por usuário',
        'Suporte prioritário via WhatsApp',
        '10 GB de armazenamento',
        'Integração via API REST'
      ],
      highlight: true
    },
    {
      name: 'Enterprise',
      price: 'Personalizado',
      period: '',
      description: 'Solução completa para grandes operações',
      features: [
        'Usuários ilimitados',
        'Todas as funcionalidades do Profissional',
        'Dashboards customizados',
        'Workflows personalizados',
        'Auditoria completa',
        'SLA garantido',
        'Gerente de conta dedicado',
        'Treinamento presencial',
        'Armazenamento ilimitado',
        'Integrações customizadas',
        'White label (opcional)',
        'Instalação on-premise (opcional)'
      ],
      highlight: false
    }
  ];

  return (
    <div className="py-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-white mb-4" style={{ fontSize: '3rem', fontWeight: 700 }}>
            Planos e Preços
          </h1>
          <p className="text-white opacity-90 max-w-3xl mx-auto" style={{ fontSize: '1.25rem' }}>
            Escolha o plano ideal para o tamanho e necessidades da sua operação. Todos incluem atualizações gratuitas e suporte técnico.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-[#F7FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-8 ${
                  plan.highlight
                    ? 'bg-gradient-to-br from-[#1E90D7] to-[#6ECFF6] text-white shadow-2xl scale-105'
                    : 'bg-white shadow-md'
                }`}
              >
                {plan.highlight && (
                  <div className="inline-block px-4 py-1 rounded-full bg-white/20 text-white mb-4" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                    Mais popular
                  </div>
                )}
                <h3
                  className={plan.highlight ? 'text-white' : 'text-[#0F1724]'}
                  style={{ fontSize: '1.875rem', fontWeight: 700 }}
                >
                  {plan.name}
                </h3>
                <div className="mt-4 mb-2">
                  <span
                    className={plan.highlight ? 'text-white' : 'text-[#0F1724]'}
                    style={{ fontSize: '3rem', fontWeight: 700 }}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className={plan.highlight ? 'text-white opacity-80' : 'text-[#0F1724] opacity-70'}>
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className={`mb-6 ${plan.highlight ? 'text-white opacity-90' : 'text-[#0F1724] opacity-70'}`}>
                  {plan.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check
                        className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                          plan.highlight ? 'text-white' : 'text-[#1E90D7]'
                        }`}
                      />
                      <span className={plan.highlight ? 'text-white' : 'text-[#0F1724]'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link to="/contato">
                  <Button
                    className={`w-full h-12 ${
                      plan.highlight
                        ? 'bg-white text-[#1E90D7] hover:bg-gray-100'
                        : 'bg-[#1E90D7] text-white hover:bg-[#1E90D7]/90'
                    }`}
                  >
                    {plan.name === 'Enterprise' ? 'Solicitar Cotação' : 'Solicitar Demo'}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[#0F1724] text-center mb-12" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
            Perguntas frequentes
          </h2>
          <div className="space-y-6">
            {[
              {
                question: 'Posso fazer upgrade do plano a qualquer momento?',
                answer: 'Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. As alterações entram em vigor no próximo ciclo de cobrança.'
              },
              {
                question: 'Existe período de teste gratuito?',
                answer: 'Sim, oferecemos 14 dias de teste gratuito para todos os planos. Não é necessário cartão de crédito para começar.'
              },
              {
                question: 'Como funciona o suporte técnico?',
                answer: 'Todos os planos incluem suporte por e-mail. O plano Profissional tem suporte prioritário via WhatsApp, e o Enterprise inclui gerente de conta dedicado.'
              },
              {
                question: 'Os dados são seguros?',
                answer: 'Sim. Todos os dados são criptografados, armazenados em nuvem segura e fazemos backups diários. Utilizamos SSL e seguimos as melhores práticas de segurança.'
              },
              {
                question: 'Posso cancelar a qualquer momento?',
                answer: 'Sim, não há período de fidelidade. Você pode cancelar quando quiser e terá acesso até o final do período pago.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-[#E6EEF7] rounded-xl p-6">
                <h3 className="text-[#0F1724] mb-2" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  {faq.question}
                </h3>
                <p className="text-[#0F1724] opacity-70">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
