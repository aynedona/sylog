import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import {
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ClipboardCheck,
  Camera,
  FileText,
  Download,
  CheckCircle2,
  XCircle
} from 'lucide-react';

export default function Dashboard() {
  const [activeView, setActiveView] = useState<'admin' | 'operator'>('admin');

  // Dados simulados
  const kpiData = [
    {
      title: 'Avarias identificadas',
      value: '23',
      change: '-15%',
      positive: true,
      icon: AlertTriangle,
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Saldo em estoque',
      value: 'R$ 1,2M',
      change: '+8%',
      positive: true,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Inspeções realizadas',
      value: '847',
      change: '+12%',
      positive: true,
      icon: ClipboardCheck,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Produtos cadastrados',
      value: '3.421',
      change: '+5%',
      positive: true,
      icon: Package,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const monthlyData = [
    { month: 'Jan', avarias: 45, inspecoes: 650, valor: 980000 },
    { month: 'Fev', avarias: 38, inspecoes: 720, valor: 1050000 },
    { month: 'Mar', avarias: 32, inspecoes: 780, valor: 1120000 },
    { month: 'Abr', avarias: 28, inspecoes: 810, valor: 1180000 },
    { month: 'Mai', avarias: 23, inspecoes: 847, valor: 1230000 }
  ];

  const supplierData = [
    { name: 'Fornecedor A', avarias: 8, color: '#1E90D7' },
    { name: 'Fornecedor B', avarias: 5, color: '#6ECFF6' },
    { name: 'Fornecedor C', avarias: 4, color: '#FF6B6B' },
    { name: 'Fornecedor D', avarias: 3, color: '#4ECDC4' },
    { name: 'Fornecedor E', avarias: 3, color: '#95E1D3' }
  ];

  const pendingInspections = [
    { id: 'NF-001234', supplier: 'Fornecedor A', products: 45, date: '06/11/2025', status: 'pending' },
    { id: 'NF-001235', supplier: 'Fornecedor B', products: 32, date: '06/11/2025', status: 'pending' },
    { id: 'NF-001236', supplier: 'Fornecedor C', products: 28, date: '06/11/2025', status: 'pending' }
  ];

  const recentInspections = [
    { id: 'NF-001230', supplier: 'Fornecedor D', products: 50, date: '05/11/2025', status: 'approved', operator: 'João Silva' },
    { id: 'NF-001231', supplier: 'Fornecedor A', products: 38, date: '05/11/2025', status: 'rejected', operator: 'Maria Santos', avarias: 5 },
    { id: 'NF-001232', supplier: 'Fornecedor E', products: 42, date: '05/11/2025', status: 'approved', operator: 'Pedro Costa' },
    { id: 'NF-001233', supplier: 'Fornecedor B', products: 35, date: '04/11/2025', status: 'approved', operator: 'Ana Lima' }
  ];

  return (
    <div className="py-8 bg-[#F7FAFC] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-[#0F1724] mb-2" style={{ fontSize: '2rem', fontWeight: 700 }}>
            Dashboard Demo
          </h1>
          <p className="text-[#0F1724] opacity-70">
            Visualização demonstrativa das funcionalidades do SyLog
          </p>
        </div>

        {/* View Toggle */}
        <div className="mb-8">
          <Tabs value={activeView} onValueChange={(v) => setActiveView(v as 'admin' | 'operator')}>
            <TabsList className="bg-white">
              <TabsTrigger value="admin">
                <Users className="mr-2 h-4 w-4" />
                Visão Admin
              </TabsTrigger>
              <TabsTrigger value="operator">
                <ClipboardCheck className="mr-2 h-4 w-4" />
                Visão Operador
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Admin View */}
        {activeView === 'admin' && (
          <div className="space-y-8">
            {/* KPIs */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {kpiData.map((kpi, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${kpi.color}`}>
                      <kpi.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <p className="text-[#0F1724] opacity-70 mb-1">{kpi.title}</p>
                  <p className="text-[#0F1724] mb-2" style={{ fontSize: '2rem', fontWeight: 700 }}>
                    {kpi.value}
                  </p>
                  <div className="flex items-center gap-1">
                    {kpi.positive ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                    <span className={kpi.positive ? 'text-green-600' : 'text-red-600'}>
                      {kpi.change}
                    </span>
                    <span className="text-[#0F1724] opacity-70">vs. mês anterior</span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Avarias ao longo do tempo */}
              <Card className="p-6">
                <h3 className="text-[#0F1724] mb-4" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  Evolução de avarias
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EEF7" />
                    <XAxis dataKey="month" stroke="#0F1724" />
                    <YAxis stroke="#0F1724" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="avarias" stroke="#FF6B6B" strokeWidth={2} name="Avarias" />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* Avarias por fornecedor */}
              <Card className="p-6">
                <h3 className="text-[#0F1724] mb-4" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  Avarias por fornecedor
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={supplierData}
                      dataKey="avarias"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label
                    >
                      {supplierData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </Card>

              {/* Valor em estoque */}
              <Card className="p-6">
                <h3 className="text-[#0F1724] mb-4" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  Valor em estoque (R$)
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EEF7" />
                    <XAxis dataKey="month" stroke="#0F1724" />
                    <YAxis stroke="#0F1724" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="valor" fill="#1E90D7" name="Valor (R$)" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Inspeções realizadas */}
              <Card className="p-6">
                <h3 className="text-[#0F1724] mb-4" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  Inspeções mensais
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EEF7" />
                    <XAxis dataKey="month" stroke="#0F1724" />
                    <YAxis stroke="#0F1724" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="inspecoes" fill="#6ECFF6" name="Inspeções" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Recent Inspections Table */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#0F1724]" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  Inspeções recentes
                </h3>
                <Button variant="outline" className="border-[#1E90D7] text-[#1E90D7]">
                  <Download className="mr-2 h-4 w-4" />
                  Exportar relatório
                </Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-[#0F1724] opacity-70">Nota Fiscal</th>
                      <th className="text-left py-3 px-4 text-[#0F1724] opacity-70">Fornecedor</th>
                      <th className="text-left py-3 px-4 text-[#0F1724] opacity-70">Produtos</th>
                      <th className="text-left py-3 px-4 text-[#0F1724] opacity-70">Data</th>
                      <th className="text-left py-3 px-4 text-[#0F1724] opacity-70">Operador</th>
                      <th className="text-left py-3 px-4 text-[#0F1724] opacity-70">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentInspections.map((inspection) => (
                      <tr key={inspection.id} className="border-b border-gray-100">
                        <td className="py-3 px-4 text-[#0F1724]">{inspection.id}</td>
                        <td className="py-3 px-4 text-[#0F1724]">{inspection.supplier}</td>
                        <td className="py-3 px-4 text-[#0F1724]">{inspection.products}</td>
                        <td className="py-3 px-4 text-[#0F1724]">{inspection.date}</td>
                        <td className="py-3 px-4 text-[#0F1724]">{inspection.operator}</td>
                        <td className="py-3 px-4">
                          {inspection.status === 'approved' ? (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                              <CheckCircle2 className="mr-1 h-3 w-3" />
                              Aprovado
                            </Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
                              <XCircle className="mr-1 h-3 w-3" />
                              {inspection.avarias} avarias
                            </Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* Operator View */}
        {activeView === 'operator' && (
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 text-center cursor-pointer hover:shadow-lg transition-shadow">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7] mx-auto mb-4">
                  <Package className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-[#0F1724] mb-2" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  Registrar mercadoria
                </h3>
                <p className="text-[#0F1724] opacity-70">
                  Cadastrar nova entrada de produtos
                </p>
              </Card>

              <Card className="p-6 text-center cursor-pointer hover:shadow-lg transition-shadow">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 mx-auto mb-4">
                  <Camera className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-[#0F1724] mb-2" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  Fazer inspeção
                </h3>
                <p className="text-[#0F1724] opacity-70">
                  Inspecionar e fotografar produtos
                </p>
              </Card>

              <Card className="p-6 text-center cursor-pointer hover:shadow-lg transition-shadow">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 mx-auto mb-4">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-[#0F1724] mb-2" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                  Gerar relatório
                </h3>
                <p className="text-[#0F1724] opacity-70">
                  Exportar dados de inspeções
                </p>
              </Card>
            </div>

            {/* Pending Inspections */}
            <Card className="p-6">
              <h3 className="text-[#0F1724] mb-4" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                Entregas pendentes de inspeção
              </h3>
              <div className="space-y-4">
                {pendingInspections.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#E6EEF7] rounded-xl p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                        <AlertTriangle className="h-6 w-6 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-[#0F1724]" style={{ fontWeight: 600 }}>
                          {item.id}
                        </p>
                        <p className="text-[#0F1724] opacity-70">
                          {item.supplier} • {item.products} produtos • {item.date}
                        </p>
                      </div>
                    </div>
                    <Button className="bg-[#1E90D7] hover:bg-[#1E90D7]/90">
                      Iniciar inspeção
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Mobile Interface Preview */}
            <Card className="p-6">
              <h3 className="text-[#0F1724] mb-4" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                Interface mobile
              </h3>
              <div className="bg-[#E6EEF7] rounded-xl p-8">
                <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                  {/* Phone Header */}
                  <div className="bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7] p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h4 style={{ fontWeight: 600 }}>Inspeção NF-001234</h4>
                      <Badge className="bg-white/20 text-white">Em andamento</Badge>
                    </div>
                    <p className="opacity-90">Fornecedor A • 45 produtos</p>
                  </div>

                  {/* Phone Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <p className="text-[#0F1724] opacity-70 mb-2">Produto atual</p>
                      <p className="text-[#0F1724]" style={{ fontWeight: 600 }}>
                        Produto ABC123 - Lote: 2025001
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-[#E6EEF7] rounded-lg p-4 text-center">
                        <p className="text-[#0F1724] opacity-70 mb-1">Inspecionados</p>
                        <p className="text-[#1E90D7]" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                          23
                        </p>
                      </div>
                      <div className="bg-[#E6EEF7] rounded-lg p-4 text-center">
                        <p className="text-[#0F1724] opacity-70 mb-1">Pendentes</p>
                        <p className="text-[#1E90D7]" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                          22
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Button className="w-full bg-[#1E90D7] hover:bg-[#1E90D7]/90">
                        <Camera className="mr-2 h-5 w-5" />
                        Tirar foto
                      </Button>
                      <Button variant="outline" className="w-full border-red-500 text-red-500">
                        <AlertTriangle className="mr-2 h-5 w-5" />
                        Marcar avaria
                      </Button>
                      <Button variant="outline" className="w-full">
                        <CheckCircle2 className="mr-2 h-5 w-5" />
                        Aprovar produto
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
