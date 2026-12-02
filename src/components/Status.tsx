import { CheckCircle2, Clock, AlertTriangle, XCircle } from 'lucide-react';

type StatusType = 'implemented' | 'partial' | 'pending';

interface StatusItem {
  item: string;
  status: StatusType;
  pending?: string;
}

const statusData: StatusItem[] = [
  { item: 'Autenticação, RLS, histórico, edição inline, exportação Word', status: 'implemented', pending: 'PDF nativo' },
  { item: 'Wizard de 12 etapas, perfis de acessibilidade (máx. 3), isolamento multidisciplinar', status: 'implemented' },
  { item: 'Persistência de imagens no Storage', status: 'implemented', pending: 'CDN e WebP' },
  { item: 'Eixos curriculares por componente', status: 'partial', pending: 'Eixos de Ciências reutilizados em História, Matemática e LP' },
  { item: 'Base BNCC', status: 'partial', pending: 'Remover fallback sintético; cadastrar texto integral' },
  { item: 'Quebra-cabeça', status: 'partial', pending: 'Três páginas físicas' },
  { item: 'Jogo da memória', status: 'partial', pending: 'Modelo visual imagem→imagem' },
  { item: 'Estados de processamento, backup, NFRs', status: 'pending' },
  { item: 'Créditos/planos', status: 'pending' },
  { item: 'Planejamento (módulo B) e material-fonte', status: 'pending', pending: 'Codificar a partir da V2' },
  { item: 'Moderação e banco colaborativo', status: 'pending', pending: 'Decidir escopo' },
];

export default function Status() {
  const implemented = statusData.filter(s => s.status === 'implemented').length;
  const partial = statusData.filter(s => s.status === 'partial').length;
  const pending = statusData.filter(s => s.status === 'pending').length;
  const total = statusData.length;

  return (
    <section id="status" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <CheckCircle2 className="w-4 h-4" /> Estado Atual
          </span>
          <h2 className="section-title">Implementado × Pendente</h2>
          <p className="section-subtitle mx-auto">
            Visão consolidada do que está pronto, parcial ou pendente no projeto.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="status-implemented rounded-2xl p-6 text-center">
            <div className="text-4xl font-black text-green-700">{implemented}</div>
            <div className="text-sm text-green-600 font-medium mt-1">Implementados</div>
            <div className="text-xs text-green-500 mt-1">{Math.round(implemented/total*100)}% do total</div>
          </div>
          <div className="status-partial rounded-2xl p-6 text-center">
            <div className="text-4xl font-black text-amber-700">{partial}</div>
            <div className="text-sm text-amber-600 font-medium mt-1">Parciais</div>
            <div className="text-xs text-amber-500 mt-1">{Math.round(partial/total*100)}% do total</div>
          </div>
          <div className="status-pending rounded-2xl p-6 text-center">
            <div className="text-4xl font-black text-red-700">{pending}</div>
            <div className="text-sm text-red-600 font-medium mt-1">Pendentes</div>
            <div className="text-xs text-red-500 mt-1">{Math.round(pending/total*100)}% do total</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Progresso geral</span>
            <span className="text-sm font-bold text-gray-900">{Math.round((implemented + partial * 0.5) / total * 100)}%</span>
          </div>
          <div className="h-4 bg-gray-200 rounded-full overflow-hidden flex">
            <div className="bg-green-500 h-full" style={{ width: `${implemented/total*100}%` }} />
            <div className="bg-amber-400 h-full" style={{ width: `${partial/total*100}%` }} />
          </div>
          <div className="flex items-center gap-4 mt-2">
            <span className="flex items-center gap-1 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-green-500" /> Concluído</span>
            <span className="flex items-center gap-1 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-amber-400" /> Parcial</span>
            <span className="flex items-center gap-1 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-gray-200" /> Pendente</span>
          </div>
        </div>

        {/* Status Table */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-6 py-4 font-semibold text-gray-700">Item</th>
                  <th className="text-center px-4 py-4 font-semibold text-gray-700 w-32">Estado</th>
                  <th className="text-left px-4 py-4 font-semibold text-gray-700">Pendência</th>
                </tr>
              </thead>
              <tbody>
                {statusData.map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-800">{row.item}</td>
                    <td className="text-center px-4 py-4">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-4 py-4 text-gray-500 text-xs">{row.pending || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Blocker */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <XCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-red-800 mb-1">Bloqueio operacional relatado</h4>
              <p className="text-sm text-red-700">
                O plano gratuito do ambiente de desenvolvimento (30 créditos mensais) interrompeu a última refatoração.
                Código e prompts devem estar em repositório próprio (Git), independente da ferramenta de geração.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusBadge({ status }: { status: StatusType }) {
  const config = {
    implemented: { icon: <CheckCircle2 className="w-3.5 h-3.5" />, label: 'Implementado', class: 'bg-green-100 text-green-700' },
    partial: { icon: <Clock className="w-3.5 h-3.5" />, label: 'Parcial', class: 'bg-amber-100 text-amber-700' },
    pending: { icon: <AlertTriangle className="w-3.5 h-3.5" />, label: 'Pendente', class: 'bg-red-100 text-red-700' },
  };
  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${c.class}`}>
      {c.icon} {c.label}
    </span>
  );
}
