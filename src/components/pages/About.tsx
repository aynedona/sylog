import React from 'react';
import { Target, Zap, Shield, Users } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export default function About() {
  const values = [
    {
      icon: Zap,
      title: 'Eficiência',
      description: 'Automatizamos processos para que você economize tempo e recursos.'
    },
    {
      icon: Shield,
      title: 'Simplicidade',
      description: 'Interfaces intuitivas que qualquer pessoa consegue usar sem treinamento complexo.'
    },
    {
      icon: Users,
      title: 'Confiabilidade',
      description: 'Dados seguros, backups automáticos e uptime garantido para sua operação.'
    },
    {
      icon: Target,
      title: 'Acessibilidade',
      description: 'Tecnologia de ponta com preços justos para empresas de todos os tamanhos.'
    }
  ];

  return (
    <div className="py-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-white mb-4" style={{ fontSize: '3rem', fontWeight: 700 }}>
            Sobre o SyLog
          </h1>
          <p className="text-white opacity-90 max-w-3xl mx-auto" style={{ fontSize: '1.25rem' }}>
            Tecnologia acessível que traz eficiência, transparência e rastreabilidade ao setor logístico.
          </p>
        </div>
      </section>

      {/* Missão */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760611656007-f767a8082758?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NjI0NDM3NDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Equipe SyLog"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-[#0F1724]" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
                Nossa missão
              </h2>
              <p className="text-[#0F1724] opacity-70" style={{ fontSize: '1.125rem' }}>
                O SyLog nasceu da necessidade real de empresas que enfrentavam prejuízos invisíveis causados pela falta de controle no recebimento e armazenamento de mercadorias.
              </p>
              <p className="text-[#0F1724] opacity-70" style={{ fontSize: '1.125rem' }}>
                Nossa missão é <strong>oferecer tecnologia acessível que traz eficiência, transparência e rastreabilidade ao setor logístico</strong>, permitindo que empresas de todos os tamanhos tenham acesso a ferramentas profissionais de controle de estoque.
              </p>
              <p className="text-[#0F1724] opacity-70" style={{ fontSize: '1.125rem' }}>
                Acreditamos que todo negócio merece ter visibilidade completa sobre suas operações, poder responsabilizar fornecedores com provas concretas e tomar decisões baseadas em dados reais — sem precisar investir fortunas em sistemas complexos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 bg-[#F7FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-[#0F1724] mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
              Nossos valores
            </h2>
            <p className="text-[#0F1724] opacity-70" style={{ fontSize: '1.125rem' }}>
              Princípios que guiam cada decisão e cada linha de código que escrevemos.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7] mx-auto">
                  <value.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-[#0F1724]" style={{ fontWeight: 600, fontSize: '1.25rem' }}>
                  {value.title}
                </h3>
                <p className="text-[#0F1724] opacity-70">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-[#0F1724] mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
              Por que escolher o SyLog?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Implementação rápida',
                description: 'Comece a usar em menos de 24 horas. Sem instalações complexas, sem configurações intermináveis. Tudo na nuvem, pronto para usar.'
              },
              {
                title: 'Custo-benefício imbatível',
                description: 'Preços justos que cabem no orçamento de pequenas e médias empresas. Sem taxas escondidas ou cobranças surpresa.'
              },
              {
                title: 'Suporte técnico humanizado',
                description: 'Time brasileiro que entende suas necessidades e fala sua língua. Resposta rápida e soluções práticas.'
              },
              {
                title: 'Atualizações constantes',
                description: 'Novos recursos e melhorias lançados regularmente, sempre incluídos no seu plano sem custo adicional.'
              },
              {
                title: 'Mobile-first',
                description: 'Desenvolvido pensando primeiro em dispositivos móveis. Perfeito para operadores em campo usando smartphones ou tablets.'
              },
              {
                title: 'Segurança em primeiro lugar',
                description: 'Criptografia, backups diários, SSL e conformidade com LGPD. Seus dados protegidos com o que há de melhor.'
              }
            ].map((diff, index) => (
              <div key={index} className="bg-[#E6EEF7] rounded-xl p-6 space-y-2">
                <h3 className="text-[#0F1724]" style={{ fontWeight: 600, fontSize: '1.25rem' }}>
                  {diff.title}
                </h3>
                <p className="text-[#0F1724] opacity-70">
                  {diff.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localização */}
      <section className="py-16 bg-[#F7FAFC]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[#0F1724] mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
            Onde estamos
          </h2>
          <p className="text-[#0F1724] opacity-70 mb-8" style={{ fontSize: '1.125rem' }}>
            Sediados em <strong>Uberlândia - MG</strong>, atendemos empresas de todo o Brasil e estamos expandindo para a América Latina.
          </p>
          <div className="bg-white rounded-xl p-8 shadow-md">
            <p className="text-[#0F1724]" style={{ fontSize: '1.125rem' }}>
              <strong>SyLog Tecnologia Logística</strong><br />
              Uberlândia - Minas Gerais<br />
              Brasil
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
