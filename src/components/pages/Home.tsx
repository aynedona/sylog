import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { 
  AlertCircle, 
  CheckCircle2, 
  TrendingUp, 
  Shield, 
  Clock, 
  DollarSign,
  ArrowRight,
  Package,
  ClipboardCheck,
  BarChart3,
  FileText
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white to-[#E6EEF7] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-[#0F1724]" style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1.2 }}>
                Controle inteligente de estoques e recebimento
              </h1>
              <p className="text-[#0F1724] opacity-80" style={{ fontSize: '1.25rem' }}>
                Reduza avarias, aumente a rastreabilidade e acompanhe o fluxo de caixa das suas mercadorias em uma plataforma simples e acessível.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contato">
                  <Button className="bg-[#1E90D7] hover:bg-[#1E90D7]/90 h-12 px-8">
                    Solicitar Demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/funcionalidades">
                  <Button variant="outline" className="h-12 px-8 border-[#1E90D7] text-[#1E90D7] hover:bg-[#E6EEF7]">
                    Ver Funcionalidades
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1740914994657-f1cdffdc418e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBpbnZlbnRvcnklMjBtYW5hZ2VtZW50fGVufDF8fHx8MTc2MjQxNDExOHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Dashboard do SyLog"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problema Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-[#0F1724] mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
              O problema
            </h2>
            <p className="text-[#0F1724] opacity-70" style={{ fontSize: '1.125rem' }}>
              A falta de controle no recebimento de mercadorias gera prejuízos invisíveis que custam caro.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: AlertCircle,
                title: 'Avarias não identificadas',
                description: 'Produtos danificados descobertos tarde demais, sem comprovação de responsabilidade.'
              },
              {
                icon: FileText,
                title: 'Falta de rastreabilidade',
                description: 'Impossibilidade de rastrear lotes, fornecedores e movimentações com precisão.'
              },
              {
                icon: Clock,
                title: 'Processos manuais lentos',
                description: 'Checklists em papel e planilhas perdidas que atrasam operações e geram erros.'
              }
            ].map((item, index) => (
              <div key={index} className="bg-[#E6EEF7] rounded-xl p-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                  <item.icon className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-[#0F1724]" style={{ fontWeight: 600, fontSize: '1.25rem' }}>
                  {item.title}
                </h3>
                <p className="text-[#0F1724] opacity-70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solução Section */}
      <section className="py-20 bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
              A solução SyLog
            </h2>
            <p className="text-white opacity-90" style={{ fontSize: '1.125rem' }}>
              Uma plataforma completa que digitaliza e automatiza todo o controle de entrada, saída e inspeção de mercadorias.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Package,
                title: 'Registro digital',
                description: 'Cadastro completo com fornecedor, nota fiscal, código e lote.'
              },
              {
                icon: ClipboardCheck,
                title: 'Checklist com fotos',
                description: 'Inspeções documentadas com imagens e vídeos como prova.'
              },
              {
                icon: BarChart3,
                title: 'Rastreabilidade total',
                description: 'Histórico completo de cada item e movimentação no sistema.'
              },
              {
                icon: FileText,
                title: 'Relatórios automáticos',
                description: 'Exportação em PDF/CSV com dados financeiros e logísticos.'
              }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#E6EEF7]">
                  <item.icon className="h-6 w-6 text-[#1E90D7]" />
                </div>
                <h3 className="text-[#0F1724]" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  {item.title}
                </h3>
                <p className="text-[#0F1724] opacity-70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-[#0F1724] mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
              Como funciona
            </h2>
            <p className="text-[#0F1724] opacity-70" style={{ fontSize: '1.125rem' }}>
              Quatro passos simples para ter controle total das suas mercadorias.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '01', title: 'Login', description: 'Acesse via web ou mobile com suas credenciais.' },
              { number: '02', title: 'Registrar', description: 'Cadastre a entrada de mercadorias com todos os dados.' },
              { number: '03', title: 'Inspecionar', description: 'Faça checklist digital e tire fotos de avarias.' },
              { number: '04', title: 'Gerar relatório', description: 'Exporte relatórios automáticos e acompanhe KPIs.' }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="text-[#6ECFF6] opacity-20 absolute -top-4 left-0" style={{ fontSize: '4rem', fontWeight: 700 }}>
                  {step.number}
                </div>
                <div className="relative pt-8 space-y-2">
                  <h3 className="text-[#0F1724]" style={{ fontWeight: 600, fontSize: '1.25rem' }}>
                    {step.title}
                  </h3>
                  <p className="text-[#0F1724] opacity-70">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-20 bg-[#E6EEF7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1560462162-88f0dcc57ce0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjB3b3JrZXIlMjBjaGVja2luZyUyMGJveGVzfGVufDF8fHx8MTc2MjQ3MTE0MXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Operador conferindo mercadorias"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="text-[#0F1724] mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
                  Benefícios reais para o seu negócio
                </h2>
                <p className="text-[#0F1724] opacity-70" style={{ fontSize: '1.125rem' }}>
                  Economia, eficiência e controle que transformam sua operação logística.
                </p>
              </div>
              <div className="space-y-4">
                {[
                  { icon: TrendingUp, text: 'Reduz perdas e avarias não identificadas' },
                  { icon: Clock, text: 'Agiliza processos de inspeção e recebimento' },
                  { icon: Shield, text: 'Responsabiliza fornecedores e setores com provas' },
                  { icon: DollarSign, text: 'Reduz custos operacionais e prejuízos invisíveis' },
                  { icon: CheckCircle2, text: 'Melhora a tomada de decisão com dados reais' }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1E90D7] flex-shrink-0">
                      <benefit.icon className="h-5 w-5 text-white" />
                    </div>
                    <p className="text-[#0F1724]" style={{ fontSize: '1.125rem' }}>
                      {benefit.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-[#0F1724] mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
              Dashboard intuitivo e poderoso
            </h2>
            <p className="text-[#0F1724] opacity-70" style={{ fontSize: '1.125rem' }}>
              Acompanhe KPIs em tempo real e tome decisões baseadas em dados.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              { label: 'Avarias identificadas', value: '23', change: '-15%', positive: true },
              { label: 'Saldo em estoque', value: 'R$ 1,2M', change: '+8%', positive: true },
              { label: 'Inspeções realizadas', value: '847', change: '+12%', positive: true }
            ].map((kpi, index) => (
              <div key={index} className="bg-[#E6EEF7] rounded-xl p-6 space-y-2">
                <p className="text-[#0F1724] opacity-70">{kpi.label}</p>
                <p className="text-[#0F1724]" style={{ fontSize: '2rem', fontWeight: 700 }}>
                  {kpi.value}
                </p>
                <p className={kpi.positive ? 'text-green-600' : 'text-red-600'}>
                  {kpi.change} vs. mês anterior
                </p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/dashboard">
              <Button className="bg-[#1E90D7] hover:bg-[#1E90D7]/90 h-12 px-8">
                Explorar Dashboard Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-br from-[#1E90D7] to-[#6ECFF6]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
            Peça uma demonstração gratuita
          </h2>
          <p className="text-white opacity-90 mb-8" style={{ fontSize: '1.25rem' }}>
            Veja na prática como o SyLog pode transformar o controle de estoques da sua empresa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contato">
              <Button className="bg-white text-[#1E90D7] hover:bg-gray-100 h-12 px-8">
                Solicitar Demonstração
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="https://wa.me/5534999999999" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="h-12 px-8 border-white text-white hover:bg-white/10">
                Falar no WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
