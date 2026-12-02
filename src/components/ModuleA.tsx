import { FileText, Image, CheckSquare, Grid3X3, Puzzle, Palette, Link2, CreditCard, ListChecks, PenTool } from 'lucide-react';

export default function ModuleA() {
  return (
    <section id="module-a" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <FileText className="w-4 h-4" /> Módulo A
          </span>
          <h2 className="section-title">Gerador de Materiais</h2>
          <p className="section-subtitle mx-auto">
            Wizard de 12 etapas, 100% no cliente até a geração. As 11 primeiras etapas não chamam IA (economia de créditos).
          </p>
        </div>

        {/* Wizard Steps */}
        <div className="mb-16">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Wizard — 12 Etapas</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              'Componente curricular',
              'Ano/Turma',
              'Eixo estruturante',
              'Objetivos de aprendizagem',
              'Habilidades BNCC',
              'ODS',
              'Formato(s)',
              'Perfil da turma',
              'Nível de dificuldade',
              'Acessibilidade (máx. 3)',
              'Revisão',
              'Geração',
            ].map((step, i) => (
              <div key={i} className={`rounded-xl p-3 text-center border ${
                i < 11 ? 'bg-primary-50 border-primary-200' : 'bg-accent-50 border-accent-200'
              }`}>
                <div className={`w-7 h-7 rounded-full mx-auto mb-2 flex items-center justify-center text-xs font-bold text-white ${
                  i < 11 ? 'bg-primary-500' : 'bg-accent-500'
                }`}>
                  {i + 1}
                </div>
                <p className="text-xs text-gray-700 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Formats */}
        <div className="mb-16">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Catálogo de Atividades</h3>
          <p className="text-sm text-gray-500 mb-6">16 formatos distribuídos em duas fases de implementação</p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Phase 1 */}
            <div className="bg-gradient-to-br from-primary-50 to-emerald-50 rounded-2xl p-6 border border-primary-100">
              <h4 className="font-bold text-primary-800 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary-500 text-white text-xs flex items-center justify-center font-bold">1</span>
                Fase 1 — 10 formatos essenciais
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormatItem icon={<CheckSquare className="w-4 h-4" />} name="Múltipla escolha" />
                <FormatItem icon={<ListChecks className="w-4 h-4" />} name="Verdadeiro/Falso" />
                <FormatItem icon={<PenTool className="w-4 h-4" />} name="Completar frases" />
                <FormatItem icon={<Link2 className="w-4 h-4" />} name="Associação de colunas" />
                <FormatItem icon={<FileText className="w-4 h-4" />} name="Questões dissertativas" />
                <FormatItem icon={<Grid3X3 className="w-4 h-4" />} name="Jogo da memória visual" />
                <FormatItem icon={<Puzzle className="w-4 h-4" />} name="Quebra-cabeça (20 peças)" />
                <FormatItem icon={<Palette className="w-4 h-4" />} name="Desenho para colorir" />
                <FormatItem icon={<CreditCard className="w-4 h-4" />} name="Liga-pontos" />
                <FormatItem icon={<Image className="w-4 h-4" />} name="Cartões de vocabulário" />
              </div>
            </div>

            {/* Phase 2 */}
            <div className="bg-gradient-to-br from-accent-50 to-blue-50 rounded-2xl p-6 border border-accent-100">
              <h4 className="font-bold text-accent-800 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-accent-500 text-white text-xs flex items-center justify-center font-bold">2</span>
                Fase 2 — Formatos avançados
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormatItem icon={<Grid3X3 className="w-4 h-4" />} name="Caça-palavras" />
                <FormatItem icon={<Grid3X3 className="w-4 h-4" />} name="Palavras cruzadas" />
                <FormatItem icon={<Image className="w-4 h-4" />} name="Loteria de imagens" />
                <FormatItem icon={<ListChecks className="w-4 h-4" />} name="Classificar por categorias" />
                <FormatItem icon={<CreditCard className="w-4 h-4" />} name="Ordenar sequência" />
                <FormatItem icon={<PenTool className="w-4 h-4" />} name="Completar sílabas" />
                <FormatItem icon={<Image className="w-4 h-4" />} name="Figura e palavra" />
                <FormatItem icon={<FileText className="w-4 h-4" />} name="Interpretação de texto" />
                <FormatItem icon={<PenTool className="w-4 h-4" />} name="Produção textual" />
                <FormatItem icon={<CheckSquare className="w-4 h-4" />} name="Situações-problema" />
              </div>
            </div>
          </div>
        </div>

        {/* AI Governance */}
        <div className="bg-gray-900 rounded-2xl p-8 text-white">
          <h3 className="text-xl font-bold mb-6">Geração e Governança de IA</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <GovernanceItem
              title="JSON estrito"
              description="Saída sempre em schema JSON estrito; resposta inválida gera erro tratado, nunca texto livre."
            />
            <GovernanceItem
              title="Validação BNCC"
              description="Código inexistente bloqueia a geração; proibido texto sintético de fallback."
            />
            <GovernanceItem
              title="Estados do material"
              description="draft → queued → generating → ready → exported, com failed e retrying."
            />
            <GovernanceItem
              title="Material-fonte (V2)"
              description="Upload de PDF/DOCX/TXT/imagem (OCR), três níveis de fidelidade: Estrito, Orientado e Ampliado."
            />
            <GovernanceItem
              title="Rastreabilidade"
              description="Cada material guarda fonte, trecho usado, modelo e prompt. Gabarito conferido contra a fonte."
            />
            <GovernanceItem
              title="Privacidade (LGPD)"
              description="Detecção e alerta de dados pessoais de estudantes em uploads."
            />
          </div>
        </div>

        {/* Output */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <OutputCard title="Pré-visualização A4" description="Fiel, gabarito alternável, edição inline tipada, reembaralhamento de associações." />
          <OutputCard title="Exportação" description="Impressão por CSS @media print, Word (.docx) e PDF nativo." />
          <OutputCard title="Histórico" description="Busca e filtros, estados de processamento, persistência de imagens no Storage." />
        </div>
      </div>
    </section>
  );
}

function FormatItem({ icon, name }: { icon: React.ReactNode; name: string }) {
  return (
    <div className="flex items-center gap-2 bg-white/80 rounded-lg px-3 py-2">
      <span className="text-gray-500">{icon}</span>
      <span className="text-sm text-gray-700">{name}</span>
    </div>
  );
}

function GovernanceItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
      <h4 className="font-semibold text-emerald-400 mb-1">{title}</h4>
      <p className="text-sm text-gray-300">{description}</p>
    </div>
  );
}

function OutputCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-surface-alt rounded-xl p-5 border border-gray-200">
      <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
