import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Package } from 'lucide-react';
import { Button } from './ui/button';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Funcionalidades', href: '/funcionalidades' },
    { name: 'Planos', href: '/planos' },
    { name: 'Sobre', href: '/sobre' },
    { name: 'Contato', href: '/contato' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#6ECFF6] to-[#1E90D7]">
              <Package className="h-6 w-6 text-white" />
            </div>
            <span className="text-[#0F1724]" style={{ fontSize: '1.5rem', fontWeight: 700 }}>SyLog</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`transition-colors ${
                  isActive(item.href)
                    ? 'text-[#1E90D7]'
                    : 'text-[#0F1724] hover:text-[#1E90D7]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex md:items-center md:gap-4">
            <Link to="/dashboard">
              <Button variant="outline" className="border-[#1E90D7] text-[#1E90D7] hover:bg-[#E6EEF7]">
                Ver Demo
              </Button>
            </Link>
            <Link to="/contato">
              <Button className="bg-[#1E90D7] hover:bg-[#1E90D7]/90">
                Solicitar Demo
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-[#0F1724]" />
            ) : (
              <Menu className="h-6 w-6 text-[#0F1724]" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 transition-colors ${
                  isActive(item.href)
                    ? 'text-[#1E90D7]'
                    : 'text-[#0F1724]'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 space-y-2">
              <Link to="/dashboard" className="block" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full border-[#1E90D7] text-[#1E90D7]">
                  Ver Demo
                </Button>
              </Link>
              <Link to="/contato" className="block" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full bg-[#1E90D7] hover:bg-[#1E90D7]/90">
                  Solicitar Demo
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
