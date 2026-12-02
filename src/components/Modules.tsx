import { FileText, Calendar, GraduationCap, ArrowRight, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

export default function Modules() {
  return (
    <section id="modules" className="py-24 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-accent-50 text-accent-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-accent-500" /> Estrutura do Produto
          </span>
          <h2 className="section-title">Dois módulos, uma plataforma</h2>
          <p className="section-subtitle mx-auto">
            O projeto contém, na prática, dois produtos que dividem a mesma base técnica,
            tratados como módulos de uma mesma plataforma com ordem de entrega definida.
          </p>
        </div>

        {/* Module Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <ModuleCard
            letter="A"
            title="Gerador de Materiais"
            description="Atividades e avaliações (16 formatos), imagens, gabarito, rubricas e exportação."
            user="Professor"
            status="implemented"
            statusLabel="Núcleo em produção"
            icon={<FileText className="w-7 h-7" />}
            gradient="from-primary-500 to-emerald-600"
          />
          <ModuleCard
            letter="B"
            title="Planejamento Docente"
            description="Plano bimestral e diário com motor de calendário, matriz de rastreabilidade e vínculo com o Caderno."
            user="Professor e coordenação"
            status="partial"
            statusLabel="Especificado; prompt pronto"
            icon={<Calendar className="w-7 h-7" />}
            gradient="from-accent-500 to-blue-600"
          />
          <ModuleCard
            letter="C"
            title="Unidade Didática 6º–9º"
            description="Sequências investigativas, mostra cultural, painel de carga horária e instrumentos de avaliação."
            user="Professor, coordenação, estudantes e famílias"
            status="partial"
            statusLabel="Conteúdo parcialmente produzido"
            icon={<GraduationCap className="w-7 h-7" />}
            gradient="from-purple-500 to-violet-600"
          />
        </div>

        {/* Order */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">Ordem de Entrega</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <OrderStep number="1" title="Estabilizar Módulo A" subtitle="Núcleo gerador" active />
            <ArrowRight className="w-6 h-6 text-gray-300 hidden md:block" />
            <div className="md:hidden"><ArrowRight className="w-6 h-6 text-gray-300 rotate-90" /></div>
            <OrderStep number="2" title="Planejamento (B)" subtitle="Motor de calendário" />
            <ArrowRight className="w-6 h-6 text-gray-300 hidden md:block" />
            <div className="md:hidden"><ArrowRight className="w-6 h-6 text-gray-300 rotate-90" /></div>
            <OrderStep number="3" title="Conteúdo Curricular (C)" subtitle="Piloto 6º ano" />
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            O módulo C é, em essência, conteúdo alimentando A e B; só deve virar plataforma própria depois do piloto.
          </p>
        </div>
      </div>
    </section>
  );
}

function ModuleCard({ letter, title, description, user, status, statusLabel, icon, gradient }: {
  letter: string; title: string; description: string; user: string;
  status: string; statusLabel: string; icon: React.ReactNode; gradient: string;
}) {
  const statusConfig: Record<string, { icon: React.ReactNode; color: string }> = {
    implemented: { icon: <CheckCircle2 className="w-4 h-4" />, color: 'bg-green-100 text-green-700' },
    partial: { icon: <Clock className="w-4 h-4" />, color: 'bg-amber-100 text-amber-700' },
    pending: { icon: <AlertTriangle className="w-4 h-4" />, color: 'bg-red-100 text-red-700' },
  };

  const config = statusConfig[status];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      <div className={`h-2 bg-gradient-to-r ${gradient}`} />
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-lg`}>
            {icon}
          </div>
          <span className="text-5xl font-black text-gray-100 group-hover:text-gray-200 transition-colors">{letter}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <span className="font-medium">Usuário:</span> {user}
        </div>
        <div className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${config.color}`}>
          {config.icon} {statusLabel}
        </div>
      </div>
    </div>
  );
}

function OrderStep({ number, title, subtitle, active }: { number: string; title: string; subtitle: string; active?: boolean }) {
  return (
    <div className={`flex items-center gap-4 rounded-xl p-4 ${active ? 'bg-primary-50 border border-primary-200' : 'bg-gray-50 border border-gray-200'}`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
        active ? 'bg-primary-600' : 'bg-gray-400'
      }`}>
        {number}
      </div>
      <div>
        <div className={`font-semibold ${active ? 'text-primary-800' : 'text-gray-700'}`}>{title}</div>
        <div className="text-xs text-gray-500">{subtitle}</div>
      </div>
    </div>
  );
}
