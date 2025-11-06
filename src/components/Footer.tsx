import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0F1724] text-white mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7]">
                <Package className="h-6 w-6 text-white" />
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>SyLog</span>
            </div>
            <p className="text-gray-400">
              Controle inteligente de estoques e recebimento para empresas modernas.
            </p>
          </div>

          {/* Links Institucionais */}
          <div>
            <h3 className="mb-4" style={{ fontWeight: 600 }}>Institucional</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/funcionalidades" className="text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  Funcionalidades
                </Link>
              </li>
              <li>
                <Link to="/planos" className="text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  Planos e Preços
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  Dashboard Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h3 className="mb-4" style={{ fontWeight: 600 }}>Suporte</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/contato" className="text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  Contato
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  Central de Ajuda
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  Documentação
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  API REST
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="mb-4" style={{ fontWeight: 600 }}>Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="h-4 w-4 text-[#6ECFF6]" />
                <span>Uberlândia - MG</span>
              </li>
              <li>
                <a href="mailto:contato@sylog.com.br" className="flex items-center gap-2 text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  <Mail className="h-4 w-4 text-[#6ECFF6]" />
                  <span>contato@sylog.com.br</span>
                </a>
              </li>
              <li>
                <a href="tel:+5534999999999" className="flex items-center gap-2 text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  <Phone className="h-4 w-4 text-[#6ECFF6]" />
                  <span>(34) 99999-9999</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/5534999999999" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-[#6ECFF6] transition-colors">
                  <MessageCircle className="h-4 w-4 text-[#6ECFF6]" />
                  <span>WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} SyLog. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
