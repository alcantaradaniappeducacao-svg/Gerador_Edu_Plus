import { useState, useEffect } from 'react';
import {
  BookOpen, Target, Layers, Cpu, Map, AlertTriangle,
  Menu, X, ChevronRight, GraduationCap, Brain,
  Users, FileText, Calendar, CheckCircle2, Clock,
  TrendingUp, Shield, Lightbulb, Heart
} from 'lucide-react';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Modules from './components/Modules';
import ModuleA from './components/ModuleA';
import ModuleB from './components/ModuleB';
import ModuleC from './components/ModuleC';
import Architecture from './components/Architecture';
import Status from './components/Status';
import Roadmap from './components/Roadmap';
import Analysis from './components/Analysis';
import Decisions from './components/Decisions';

const navItems = [
  { id: 'hero', label: 'Início', icon: BookOpen },
  { id: 'problem', label: 'Problema', icon: Target },
  { id: 'modules', label: 'Módulos', icon: Layers },
  { id: 'module-a', label: 'Gerador', icon: FileText },
  { id: 'module-b', label: 'Planejamento', icon: Calendar },
  { id: 'module-c', label: 'Unidade Didática', icon: GraduationCap },
  { id: 'architecture', label: 'Arquitetura', icon: Cpu },
  { id: 'status', label: 'Status', icon: CheckCircle2 },
  { id: 'roadmap', label: 'Roadmap', icon: Map },
  { id: 'analysis', label: 'Análise', icon: AlertTriangle },
  { id: 'decisions', label: 'Decisões', icon: Lightbulb },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPos = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-alt">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg gradient-hero flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-gray-900 text-lg">Gerador Edu Plus</span>
                <span className="hidden sm:inline text-xs text-gray-500 ml-2">Documento Mestre · Nov 2026</span>
              </div>
            </div>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.slice(0, 6).map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`nav-link ${activeSection === item.id ? 'active' : 'text-gray-600'}`}
                >
                  {item.label}
                </button>
              ))}
              <div className="relative group">
                <button className="nav-link text-gray-600 flex items-center gap-1">
                  Mais <ChevronRight className="w-3 h-3 rotate-90" />
                </button>
                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  {navItems.slice(6).map(item => (
                    <button
                      key={item.id}
                      onClick={() => scrollTo(item.id)}
                      className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-700 flex items-center gap-2"
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg animate-fade-in">
            <div className="px-4 py-3 space-y-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 text-sm font-medium ${
                    activeSection === item.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <Problem />
        <Modules />
        <ModuleA />
        <ModuleB />
        <ModuleC />
        <Architecture />
        <Status />
        <Roadmap />
        <Analysis />
        <Decisions />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-lg">Gerador Edu Plus</span>
              </div>
              <p className="text-gray-400 text-sm">
                Plataforma de IA para professores da rede pública de São Paulo.
                Atividades, avaliações e planos de aula alinhados à BNCC e ao Currículo da Cidade.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Princípios</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2"><Heart className="w-3 h-3 text-primary-400" /> Contextualização territorial</li>
                <li className="flex items-center gap-2"><Users className="w-3 h-3 text-primary-400" /> Transversalidade e diversidade</li>
                <li className="flex items-center gap-2"><Shield className="w-3 h-3 text-primary-400" /> Perspectiva crítica e emancipadora</li>
                <li className="flex items-center gap-2"><TrendingUp className="w-3 h-3 text-primary-400" /> Acessibilidade e DUA</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Stack Técnica</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>React 19 + TypeScript</li>
                <li>TanStack Start/Router + Vite</li>
                <li>Tailwind CSS v4 + Radix/shadcn</li>
                <li>Supabase (Auth, PostgreSQL, Storage)</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
            <p>Documento Mestre consolidado · Versão Novembro de 2026 · Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
