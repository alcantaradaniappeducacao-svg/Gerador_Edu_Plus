import { Cpu, Database, Shield, Zap, Server, Globe } from 'lucide-react';

export default function Architecture() {
  return (
    <section id="architecture" className="py-24 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <Cpu className="w-4 h-4" /> Arquitetura Técnica
          </span>
          <h2 className="section-title">Stack e Infraestrutura</h2>
          <p className="section-subtitle mx-auto">
            Arquitetura que economiza custo: wizard no cliente, algoritmos locais, JSON estrito e validação determinística de BNCC.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <TechCard
            icon={<Cpu className="w-6 h-6" />}
            title="Frontend"
            items={['React 19 + TypeScript', 'TanStack Start/Router', 'Vite', 'Tailwind CSS v4', 'Radix/shadcn']}
            color="blue"
          />
          <TechCard
            icon={<Database className="w-6 h-6" />}
            title="Backend & Dados"
            items={['Supabase Auth', 'PostgreSQL com RLS', 'Storage (bucket próprio)', 'RLS por user_id', 'Backup diário']}
            color="green"
          />
          <TechCard
            icon={<Zap className="w-6 h-6" />}
            title="IA & Geração"
            items={['Lovable AI Gateway', 'JSON schema estrito', 'Validação BNCC determinística', 'Algoritmos locais', 'Sem custo para wizard']}
            color="purple"
          />
          <TechCard
            icon={<Server className="w-6 h-6" />}
            title="Exportação"
            items={['Biblioteca docx (Word)', 'jsPDF / impressão (PDF)', 'CSS @media print', 'WebP + CDN', 'Persistência imediata']}
            color="orange"
          />
          <TechCard
            icon={<Shield className="w-6 h-6" />}
            title="Qualidade"
            items={['Vitest', 'WCAG 2.2 AA', 'Idempotência na geração', 'LGPD compliance', 'Testes automatizados']}
            color="red"
          />
          <TechCard
            icon={<Globe className="w-6 h-6" />}
            title="Estrutura de Pastas"
            items={['src/data (currículo, BNCC, ODS)', 'src/lib (catálogo, algoritmos)', 'src/routes (wizard, histórico)', 'src/components (preview, UI)', 'src/integrations/supabase']}
            color="teal"
          />
        </div>

        {/* Database */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-12">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Banco de Dados (Supabase)</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {['materiais', 'ilustracoes', 'planos_aula', 'creditos', 'source_documents', 'daily_plans', 'generation_jobs'].map((table) => (
              <div key={table} className="bg-gray-50 rounded-xl p-3 text-center border border-gray-200">
                <Database className="w-4 h-4 text-gray-400 mx-auto mb-1" />
                <span className="text-xs font-mono text-gray-700">{table}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4 text-center">
            Todas as tabelas com Row Level Security (RLS) por <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">user_id</code>
          </p>
        </div>

        {/* NFRs */}
        <div className="bg-gray-900 rounded-2xl p-8 text-white">
          <h3 className="text-lg font-bold mb-6">Requisitos Não Funcionais</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <NFRCard label="Geração" value="≤ 60s (95% dos casos)" />
            <NFRCard label="Concorrência" value="50 req. simultâneas/tenant" />
            <NFRCard label="Disponibilidade" value="99,5% em horário comercial" />
            <NFRCard label="Backup" value="Diário, retenção 30 dias" />
            <NFRCard label="RTO / RPO" value="< 4h / < 24h" />
            <NFRCard label="Acessibilidade" value="WCAG 2.2 AA" />
          </div>
        </div>

        {/* Local Algorithms */}
        <div className="mt-8 bg-gradient-to-br from-primary-50 to-emerald-50 rounded-2xl p-8 border border-primary-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Algoritmos Locais (sem custo de IA)</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Cruzadinha</h4>
              <p className="text-xs text-gray-600">Backtracking com lista de palavras não cruzadas</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Quebra-cabeça</h4>
              <p className="text-xs text-gray-600">Curvas de Bézier para peças com encaixe realista</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Jogo da Memória</h4>
              <p className="text-xs text-gray-600">Modelo visual imagem→imagem, sem leitura extensa</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Edição Inline</h4>
              <p className="text-xs text-gray-600">structuredClone para cópia profunda do estado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TechCard({ icon, title, items, color }: { icon: React.ReactNode; title: string; items: string[]; color: string }) {
  const colors: Record<string, string> = {
    blue: 'bg-blue-50 border-blue-200 text-blue-600',
    green: 'bg-green-50 border-green-200 text-green-600',
    purple: 'bg-purple-50 border-purple-200 text-purple-600',
    orange: 'bg-orange-50 border-orange-200 text-orange-600',
    red: 'bg-red-50 border-red-200 text-red-600',
    teal: 'bg-teal-50 border-teal-200 text-teal-600',
  };

  return (
    <div className={`rounded-2xl border p-5 ${colors[color]} transition-all hover:shadow-md`}>
      <div className="mb-3">{icon}</div>
      <h4 className="font-bold text-gray-900 mb-3">{title}</h4>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item} className="text-xs text-gray-700 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-gray-400" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function NFRCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
      <span className="text-xs text-gray-400 uppercase tracking-wide">{label}</span>
      <p className="text-sm font-semibold text-emerald-400 mt-1">{value}</p>
    </div>
  );
}
