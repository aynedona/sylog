import React from 'react';
import { 
  Database, 
  Camera, 
  QrCode, 
  TrendingUp, 
  FileText, 
  Users, 
  Cloud, 
  Shield,
  Package,
  BarChart3,
  CheckCircle2,
  Clock
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Database,
      title: 'Registro digital completo',
      description: 'Cadastre mercadorias com todos os dados necessários: fornecedor, nota fiscal, código do produto, número de lote, quantidade e data de entrada. Eliminação total de papéis e planilhas perdidas.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Camera,
      title: 'Checklist de inspeção com fotos e vídeos',
      description: 'Documente o estado das mercadorias com imagens e vídeos anexados diretamente ao registro. Tenha provas visuais de avarias, embalagens danificadas ou não conformidades no recebimento.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: QrCode,
      title: 'Scanner de código de barras e QR Code',
      description: 'Acelere o registro de produtos usando leitores de código de barras e QR Code. Compatível com dispositivos móveis e scanners profissionais.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: TrendingUp,
      title: 'Controle de entrada e saída + fluxo de caixa',
      description: 'Monitore toda a movimentação de mercadorias vinculada ao impacto financeiro. Saiba exatamente quanto está entrando, saindo e o valor em estoque.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: FileText,
      title: 'Relatórios automáticos (PDF/CSV)',
      description: 'Gere relatórios completos de avarias, movimentações, estoque e fluxo de caixa com um clique. Exportação em PDF para apresentações e CSV para análises.',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Users,
      title: 'Permissões por usuário',
      description: 'Defina perfis de acesso: Operador (registra e inspeciona), Supervisor (aprova e gera relatórios), Financeiro (acesso aos dados de caixa) e Admin (configuração completa).',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Cloud,
      title: 'Backup automático em nuvem',
      description: 'Todos os dados são salvos automaticamente em nuvem segura. Acesse de qualquer lugar, a qualquer momento, sem risco de perda de informações.',
      color: 'from-teal-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Segurança com SSL e criptografia',
      description: 'Conexão protegida com certificado SSL e dados criptografados. Conformidade com boas práticas de segurança da informação.',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: Package,
      title: 'Rastreabilidade completa por lote',
      description: 'Acompanhe o histórico completo de cada lote: de onde veio, quando chegou, quem inspecionou, se teve avarias e para onde foi.',
      color: 'from-violet-500 to-purple-500'
    },
    {
      icon: BarChart3,
      title: 'Dashboards e KPIs em tempo real',
      description: 'Visualize indicadores de desempenho: taxa de avarias, valor em estoque, movimentações diárias, fornecedores com mais problemas e muito mais.',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: CheckCircle2,
      title: 'Aprovação e workflows customizáveis',
      description: 'Configure fluxos de aprovação para recebimento de mercadorias. Defina etapas obrigatórias e responsáveis por cada validação.',
      color: 'from-lime-500 to-green-500'
    },
    {
      icon: Clock,
      title: 'Histórico completo de alterações',
      description: 'Todas as modificações ficam registradas com data, hora e usuário responsável. Auditoria completa de todas as operações realizadas.',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  return (
    <div className="py-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-white mb-4" style={{ fontSize: '3rem', fontWeight: 700 }}>
            Funcionalidades
          </h1>
          <p className="text-white opacity-90 max-w-3xl mx-auto" style={{ fontSize: '1.25rem' }}>
            Conheça todas as ferramentas que tornam o SyLog a solução completa para controle de estoques e recebimento de mercadorias.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-[#F7FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color}`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-[#0F1724]" style={{ fontWeight: 600, fontSize: '1.25rem' }}>
                  {feature.title}
                </h3>
                <p className="text-[#0F1724] opacity-70">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrações */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-[#0F1724] mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
              Integrações poderosas
            </h2>
            <p className="text-[#0F1724] opacity-70" style={{ fontSize: '1.125rem' }}>
              O SyLog se conecta com as ferramentas que você já usa.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'WhatsApp', description: 'Notificações e alertas via WhatsApp' },
              { title: 'E-mail', description: 'Relatórios automáticos por e-mail' },
              { title: 'API REST', description: 'Integração com ERPs e sistemas externos' },
              { title: 'Exportação', description: 'PDF, CSV e Excel' }
            ].map((integration, index) => (
              <div key={index} className="bg-[#E6EEF7] rounded-xl p-6 text-center space-y-2">
                <h3 className="text-[#0F1724]" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  {integration.title}
                </h3>
                <p className="text-[#0F1724] opacity-70">
                  {integration.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
