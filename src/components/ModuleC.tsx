import { GraduationCap, FlaskConical, Calculator, Landmark, Globe, Clock, Users, BookOpen, CheckCircle2 } from 'lucide-react';

export default function ModuleC() {
  return (
    <section id="module-c" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <GraduationCap className="w-4 h-4" /> Módulo C
          </span>
          <h2 className="section-title">Unidade Didática Integrada — 6º ao 9º Ano</h2>
          <p className="section-subtitle mx-auto">
            Sequências investigativas para Ciências, Matemática, História e Geografia,
            organizadas por problema central de território (São Paulo/Cidade Ademar).
          </p>
        </div>

        {/* Carga Horária Table */}
        <div className="mb-16 overflow-x-auto">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Carga Horária (aulas de 40 min)</h3>
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-6 py-4 font-semibold text-gray-700">Ano</th>
                  <th className="text-center px-4 py-4 font-semibold text-gray-700">
                    <div className="flex items-center justify-center gap-1"><FlaskConical className="w-4 h-4 text-green-600" /> Ciências</div>
                  </th>
                  <th className="text-center px-4 py-4 font-semibold text-gray-700">
                    <div className="flex items-center justify-center gap-1"><Calculator className="w-4 h-4 text-blue-600" /> Matemática</div>
                  </th>
                  <th className="text-center px-4 py-4 font-semibold text-gray-700">
                    <div className="flex items-center justify-center gap-1"><Landmark className="w-4 h-4 text-amber-600" /> História</div>
                  </th>
                  <th className="text-center px-4 py-4 font-semibold text-gray-700">
                    <div className="flex items-center justify-center gap-1"><Globe className="w-4 h-4 text-purple-600" /> Geografia</div>
                  </th>
                  <th className="text-center px-4 py-4 font-semibold text-gray-700">Aulas/Bim</th>
                  <th className="text-center px-4 py-4 font-semibold text-gray-700">Aulas/Ano</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: '6º', ciencias: '4/sem · 38', mat: '5/sem · 45', hist: '4/sem · 38', geo: '3/sem · 28', bim: 149, totalAno: 596 },
                  { label: '7º', ciencias: '4/sem · 38', mat: '5/sem · 45', hist: '4/sem · 38', geo: '2/sem · 20', bim: 141, totalAno: 564 },
                  { label: '8º', ciencias: '4/sem · 38', mat: '5/sem · 45', hist: '3/sem · 28', geo: '2/sem · 20', bim: 131, totalAno: 524 },
                  { label: '9º', ciencias: '4/sem · 38', mat: '5/sem · 45', hist: '3/sem · 28', geo: '2/sem · 20', bim: 131, totalAno: 524 },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 font-bold text-gray-900">{row.label} ano</td>
                    <td className="text-center px-4 py-4 text-gray-600">{row.ciencias}</td>
                    <td className="text-center px-4 py-4 text-gray-600">{row.mat}</td>
                    <td className="text-center px-4 py-4 text-gray-600">{row.hist}</td>
                    <td className="text-center px-4 py-4 text-gray-600">{row.geo}</td>
                    <td className="text-center px-4 py-4 font-semibold text-primary-700">{row.bim}</td>
                    <td className="text-center px-4 py-4 font-bold text-primary-800">{row.totalAno}</td>
                  </tr>
                ))}
                <tr className="bg-primary-50 font-bold">
                  <td className="px-6 py-4 text-primary-800">Total</td>
                  <td colSpan={4} className="text-center px-4 py-4 text-primary-600">4 componentes integrados</td>
                  <td className="text-center px-4 py-4 text-primary-700">552</td>
                  <td className="text-center px-4 py-4 text-primary-800 text-lg">2.208</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Architecture */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-6 border border-purple-100">
            <h3 className="font-bold text-gray-900 mb-4">Arquitetura Pedagógica</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 shrink-0" />
                Problema central de território organiza os quatro componentes
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 shrink-0" />
                Oito movimentos em cada unidade investigativa
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 shrink-0" />
                Mostra cultural bimestral (apresentação entre a 30ª e 32ª aula)
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 shrink-0" />
                Integração obrigatória dos Cadernos Antirracista, Povos Originários e Imigrante
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 shrink-0" />
                Cobertura integral: tudo da BNCC e do Currículo em alguma aula ao longo do ano
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
            <h3 className="font-bold text-gray-900 mb-4">Cada Aula Deve Conter</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Conceito específico',
                'Fonte/texto/mapa/vídeo',
                'Pergunta de saída',
                'Erro provável',
                'Ação do professor',
                'Tarefa do estudante',
                'Evidência a guardar',
                'Relação com aulas adj.',
                'Material necessário',
                'Alternativa acessível',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 bg-white/60 rounded-lg px-3 py-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-xs text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Instruments */}
        <div className="mb-16">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Instrumentos Prontos para Preencher</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              'Rubrica de investigação',
              'Rubrica do produto',
              'Ficha individual',
              'Ficha de grupo',
              'Diário de investigação',
              'Leitura de fontes',
              'Registro de recuperação',
              'Autoavaliação',
              'Devolutiva das famílias',
              'Conselho de classe',
            ].map((item) => (
              <div key={item} className="bg-gray-50 rounded-xl p-3 text-center border border-gray-200 hover:bg-purple-50 hover:border-purple-200 transition-colors">
                <BookOpen className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                <span className="text-xs font-medium text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Production Status */}
        <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Progresso de Produção do Conteúdo</h3>
          <div className="space-y-4">
            <ProgressItem label="1º bimestre (6º ao 9º) — Detalhamento específico" progress={75} />
            <ProgressItem label="Integração dos Cadernos no 6º ano" progress={60} />
            <ProgressItem label="4º bimestre (6º ao 9º) — Em detalhamento" progress={40} />
            <ProgressItem label="2º bimestre — Conferência de códigos BNCC" progress={30} />
            <ProgressItem label="3º bimestre — Iniciado (6º e 8º)" progress={20} />
            <ProgressItem label="Conferência de códigos BNCC — História e Ciências 6º" progress={15} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProgressItem({ label, progress }: { label: string; progress: number }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-gray-700">{label}</span>
        <span className="text-xs font-bold text-gray-500">{progress}%</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full transition-all duration-1000"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
