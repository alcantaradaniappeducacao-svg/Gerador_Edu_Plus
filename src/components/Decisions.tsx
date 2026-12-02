import { Lightbulb, HelpCircle, DollarSign, BookOpen, Users, Image, Layout } from 'lucide-react';

export default function Decisions() {
  return (
    <section id="decisions" className="py-24 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <Lightbulb className="w-4 h-4" /> Decisões em Aberto
          </span>
          <h2 className="section-title">Perguntas para Decidir</h2>
          <p className="section-subtitle mx-auto">
            Questões estratégicas que precisam de resposta antes da próxima fase do projeto.
          </p>
        </div>

        {/* Open Questions */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <DecisionCard
            icon={<DollarSign className="w-6 h-6" />}
            number={1}
            question="Preço do plano Pro e política de créditos para professores da rede"
            context="Aparecem R$ 29, R$ 39,90 e R$ 49,90 em versões diferentes. Professor da rede pública raramente paga assinatura individual."
            options={['R$ 29/mês', 'R$ 39,90/mês', 'R$ 49,90/mês', 'Gratuito via contrato com rede']}
          />
          <DecisionCard
            icon={<BookOpen className="w-6 h-6" />}
            number={2}
            question="Qual edição dos Cadernos e da BNCC a escola usa?"
            context="Necessária para a matriz de rastreabilidade com páginas exatas. Sem acesso aos exemplares oficiais, a matriz não pode ser preenchida com precisão."
            options={['Edição 2024', 'Edição 2025', 'A confirmar com a escola']}
          />
          <DecisionCard
            icon={<Users className="w-6 h-6" />}
            number={3}
            question="Banco colaborativo: público ou restrito à escola?"
            context="Quem modera o conteúdo compartilhado? Como garantir qualidade pedagógica e alinhamento curricular?"
            options={['Público (com moderação)', 'Restrito à escola', 'Por DRE/região', 'Ainda não decidido']}
          />
          <DecisionCard
            icon={<Image className="w-6 h-6" />}
            number={4}
            question="Fonte das imagens: IA, bancos livres ou ambos?"
            context="Imagens geradas por IA de grupos étnicos exigem revisão humana contra estereótipos. Busca na web traz risco de direitos autorais."
            options={['Apenas IA (com revisão)', 'Bancos livres licenciados', 'Ambos (com curadoria)', 'A definir']}
          />
          <DecisionCard
            icon={<Layout className="w-6 h-6" />}
            number={5}
            question="Módulo C: plataforma própria ou conteúdo dentro do módulo B?"
            context="O módulo C é, em essência, conteúdo alimentando A e B. Só deve virar plataforma própria depois do piloto."
            options={['Conteúdo dentro do B', 'Plataforma própria (após piloto)', 'Site público para famílias (mostra cultural)']}
          />
        </div>

        {/* Business Model Summary */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-12">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Modelo de Negócio e Créditos</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Decidido</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Plano gratuito com 3 atividades/mês
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Pro ilimitado
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Plano Escola (créditos compartilhados) na versão 3
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Google Classroom/Teams na v2.0
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Em aberto</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Preço do Pro (R$ 29, 39,90 ou 49,90)
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Licença para escola e rede
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Moderação de conteúdo compartilhado
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Foco: professor individual (freemium) vs escola/DRE (contrato)
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Key Insight */}
        <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-8 border border-violet-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center shrink-0">
              <HelpCircle className="w-6 h-6 text-violet-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Questão estratégica central</h3>
              <p className="text-gray-700">
                O foco do primeiro ano é <strong>professor individual (freemium)</strong> ou <strong>escola/DRE (contrato)</strong>?
                A resposta muda preço, créditos e funcionalidades. O plano gratuito de 3 atividades por mês é restritivo
                frente a concorrentes que oferecem uso gratuito amplo. A receita realista para professor da rede pública
                vem de contrato institucional, não de assinatura individual.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DecisionCard({ icon, number, question, context, options }: {
  icon: React.ReactNode; number: number; question: string; context: string; options: string[];
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-all">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600 shrink-0">
          {icon}
        </div>
        <div>
          <span className="text-xs font-bold text-violet-500 uppercase">Decisão #{number}</span>
          <h4 className="font-bold text-gray-900 mt-1">{question}</h4>
        </div>
      </div>
      <p className="text-sm text-gray-600 mb-4">{context}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <span key={opt} className="bg-gray-100 text-gray-700 rounded-full px-3 py-1 text-xs font-medium">
            {opt}
          </span>
        ))}
      </div>
    </div>
  );
}
