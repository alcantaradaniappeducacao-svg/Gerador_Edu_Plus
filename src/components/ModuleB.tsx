import { Calendar, Clock, Target, BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ModuleB() {
  return (
    <section id="module-b" className="py-24 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-accent-50 text-accent-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <Calendar className="w-4 h-4" /> Módulo B
          </span>
          <h2 className="section-title">Planejamento Docente</h2>
          <p className="section-subtitle mx-auto">
            Plano bimestral e diário com motor de calendário, matriz de rastreabilidade curricular e vínculo com o Caderno de Saberes e Aprendizagens.
          </p>
        </div>

        {/* Plano Bimestral */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-accent-600" />
              Plano Bimestral — 8 Seções
            </h3>
            <div className="space-y-3">
              {[
                { num: 'I', title: 'Identificação', desc: 'Unidade, DRE, professor, componente, ano, bimestre, carga horária' },
                { num: 'II', title: 'Tema geral', desc: 'Contextualização territorial' },
                { num: 'III', title: 'Objetivos', desc: 'Geral e específicos' },
                { num: 'IV', title: 'Bases curriculares', desc: 'Objetos de conhecimento, habilidades BNCC, competências gerais, ODS' },
                { num: 'V', title: 'Metodologias ativas', desc: 'Estratégias e recursos' },
                { num: 'VI', title: 'Avaliação', desc: 'Diagnóstica, formativa, somativa, autoavaliação com rubricas' },
                { num: 'VII', title: 'Inclusão (DUA)', desc: 'Recuperação contínua' },
                { num: 'VIII', title: 'Produto final', desc: 'Entrega bimestral' },
              ].map((item) => (
                <div key={item.num} className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent-50 transition-colors">
                  <span className="w-8 h-8 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center text-xs font-bold shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <span className="font-semibold text-gray-900 text-sm">{item.title}</span>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Plano Diário */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary-600" />
              Plano Diário — 7 Seções (40 min)
            </h3>
            <div className="space-y-3">
              {[
                { num: 'I', title: 'Identificação', desc: 'Aula nº, data, turma, duração, título' },
                { num: 'II', title: 'Alinhamento curricular', desc: 'Objetivos, objeto, habilidades, ODS' },
                { num: 'III', title: 'Desenvolvimento em 5 etapas', desc: 'Acolhida, problematização, desenvolvimento com níveis, sistematização, fechamento' },
                { num: 'IV', title: 'Estratégias e recursos', desc: 'Materiais e tecnologias' },
                { num: 'V', title: 'Avaliação da aula', desc: 'Rubrica em 3 níveis' },
                { num: 'VI', title: 'Inclusão e recuperação', desc: 'Reforço imediato' },
                { num: 'VII', title: 'Revisão', desc: 'Preparação para a aula seguinte' },
              ].map((item) => (
                <div key={item.num} className="flex items-start gap-3 p-3 rounded-lg hover:bg-primary-50 transition-colors">
                  <span className="w-8 h-8 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <span className="font-semibold text-gray-900 text-sm">{item.title}</span>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Motor de Calendário */}
        <div className="bg-gradient-to-br from-accent-50 to-blue-50 rounded-2xl p-8 border border-accent-100 mb-12">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-accent-600" />
            Motor de Calendário
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h4 className="font-semibold text-gray-900 text-sm mb-2">Entrada</h4>
              <p className="text-xs text-gray-600">Datas do bimestre + calendário anual da escola (upload)</p>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h4 className="font-semibold text-gray-900 text-sm mb-2">Processamento</h4>
              <p className="text-xs text-gray-600">Dias úteis (sem fins de semana e feriados nacionais/municipais de SP), reservas obrigatórias</p>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h4 className="font-semibold text-gray-900 text-sm mb-2">Saída</h4>
              <p className="text-xs text-gray-600">Total bruto/líquido de aulas, cronograma antes dos planos diários, reajuste automático</p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-accent-100 rounded-lg">
            <p className="text-xs text-accent-800">
              <strong>Reservas obrigatórias:</strong> 1 prova bimestral, 1 reunião, provas mensais, 2 atividades avaliativas espaçadas.
              Alerta ao professor a cada alteração no calendário.
            </p>
          </div>
        </div>

        {/* Matriz de Rastreabilidade */}
        <div className="bg-white rounded-2xl border-2 border-primary-300 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
              <Target className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Matriz de Rastreabilidade Curricular</h3>
              <p className="text-sm text-primary-600 font-medium">Prioridade nº 1 do planejamento</p>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-6">
            Cada aula deve se ligar a todos os níveis abaixo. Sem essa matriz não é possível afirmar que todo o conteúdo programático foi contemplado.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {['Ano', 'Bimestre', 'Unidade', 'Aula', 'Caderno (pág.)', 'Objetivo', 'Habilidade BNCC', 'Evidência', 'Produto bimestral', 'Conexão'].map((item, i, arr) => (
              <span key={item} className="flex items-center gap-2">
                <span className="bg-primary-50 border border-primary-200 text-primary-800 rounded-lg px-3 py-1.5 text-xs font-medium">
                  {item}
                </span>
                {i < arr.length - 1 && <ArrowRight className="w-3 h-3 text-gray-300" />}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
