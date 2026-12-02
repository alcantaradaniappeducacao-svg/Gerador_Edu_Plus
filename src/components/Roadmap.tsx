import { Map, CheckCircle2, Clock, Target } from 'lucide-react';

interface Phase {
  number: string;
  title: string;
  deliveries: string[];
  exitCriteria: string;
  color: string;
  status: 'done' | 'active' | 'upcoming';
}

const phases: Phase[] = [
  {
    number: '0',
    title: 'Congelar o contrato',
    deliveries: ['Documento único', 'Contrato curricular (eixos e BNCC oficiais)', 'Numeração de requisitos reconciliada'],
    exitCriteria: 'Zero fallback sintético; matriz de requisitos fechada',
    color: 'bg-gray-500',
    status: 'active',
  },
  {
    number: '1',
    title: 'Estabilizar o núcleo (MVP)',
    deliveries: ['10 formatos', 'Estados de processamento', 'Backup', 'Créditos', 'Word + PDF', 'CabeçalhoEscolar'],
    exitCriteria: 'Testes verdes; 10 professores geram material real',
    color: 'bg-primary-500',
    status: 'upcoming',
  },
  {
    number: '2',
    title: 'Planejamento',
    deliveries: ['Motor de calendário', 'Plano bimestral e diário', 'Matriz de rastreabilidade (6º ano, 1º bim.)', 'Rubricas e fichas'],
    exitCriteria: 'Plano diário válido e imprimível',
    color: 'bg-accent-500',
    status: 'upcoming',
  },
  {
    number: '3',
    title: 'Piloto',
    deliveries: ['6º ano, 1º bimestre em uma turma real', 'Medir tempo, produções, barreiras de acessibilidade'],
    exitCriteria: 'Relatório do piloto e revisão do conteúdo',
    color: 'bg-purple-500',
    status: 'upcoming',
  },
  {
    number: '4',
    title: 'Expansão',
    deliveries: ['Demais bimestres e anos', 'Material-fonte com OCR', 'Fase 2 de formatos', 'Painel visual de carga horária'],
    exitCriteria: 'Cobertura curricular verificada',
    color: 'bg-violet-500',
    status: 'upcoming',
  },
  {
    number: '5',
    title: 'Escala',
    deliveries: ['Plano Escola/rede', 'Banco colaborativo com moderação', 'Classroom/Teams'],
    exitCriteria: 'Contratos piloto com escolas',
    color: 'bg-pink-500',
    status: 'upcoming',
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <Map className="w-4 h-4" /> Roadmap
          </span>
          <h2 className="section-title">Roadmap Consolidado</h2>
          <p className="section-subtitle mx-auto">
            Seis fases com entregas e critérios de saída definidos. Da estabilização do contrato curricular à escala com escolas.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gray-300 via-primary-300 to-violet-300" />

          <div className="space-y-8">
            {phases.map((phase, i) => (
              <div key={i} className="relative pl-16 md:pl-20">
                {/* Dot */}
                <div className={`absolute left-3.5 md:left-5.5 w-5 h-5 rounded-full border-4 border-white shadow-md ${phase.color} ${
                  phase.status === 'active' ? 'ring-4 ring-primary-200 animate-pulse' : ''
                }`} />

                {/* Card */}
                <div className={`bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition-all ${
                  phase.status === 'active' ? 'border-primary-300 ring-1 ring-primary-100' : 'border-gray-200'
                }`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className={`text-2xl font-black ${phase.status === 'active' ? 'text-primary-600' : 'text-gray-300'}`}>
                        Fase {phase.number}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900">{phase.title}</h3>
                    </div>
                    <span className={`text-xs font-medium rounded-full px-3 py-1 ${
                      phase.status === 'done' ? 'bg-green-100 text-green-700' :
                      phase.status === 'active' ? 'bg-primary-100 text-primary-700' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {phase.status === 'done' ? 'Concluída' : phase.status === 'active' ? 'Em andamento' : 'Próxima'}
                    </span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Entregas</h4>
                      <ul className="space-y-1.5">
                        {phase.deliveries.map((d, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Critério de saída</h4>
                      <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                        <p className="text-sm text-gray-700 flex items-start gap-2">
                          <Target className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                          {phase.exitCriteria}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
