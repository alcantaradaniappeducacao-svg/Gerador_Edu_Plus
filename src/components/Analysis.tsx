import { AlertTriangle, CheckCircle2, TrendingUp, Shield, AlertOctagon } from 'lucide-react';

export default function Analysis() {
  return (
    <section id="analysis" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <AlertTriangle className="w-4 h-4" /> Análise Crítica
          </span>
          <h2 className="section-title">Pontos Fortes e Inconsistências</h2>
          <p className="section-subtitle mx-auto">
            Avaliação honesta do projeto: o que está forte, o que precisa ser corrigido antes de qualquer expansão, e os riscos principais.
          </p>
        </div>

        {/* Strengths */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" /> O que está forte
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <StrengthCard
              title="Diferencial real e específico"
              description="Alinhamento ao Currículo da Cidade de SP, Cadernos antirracista/imigrante/povos originários, DUA e rubricas em três níveis. Ferramentas internacionais não entregam isso."
            />
            <StrengthCard
              title="Arquitetura que economiza custo"
              description="Wizard no cliente, algoritmos locais (cruzadinha, quebra-cabeça), JSON estrito e validação determinística de BNCC."
            />
            <StrengthCard
              title="Coerência da carga horária"
              description="Os números por ano e componente fecham em 2.208 aulas, o que permite uma matriz de cobertura verificável."
            />
            <StrengthCard
              title="Regra de ouro pedagógica"
              description="Diagnóstico em 3 níveis transforma o material em instrumento de avaliação, não só em lista de exercícios."
            />
          </div>
        </div>

        {/* Inconsistencies */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" /> Inconsistências encontradas (corrigir antes de expandir)
          </h3>
          <div className="space-y-3">
            {[
              { title: 'Contagem de requisitos', desc: 'Aparecem 187, 210 e 252. A matriz resumida lista só 102 requisitos mas afirma 210.' },
              { title: 'Testes', desc: 'Documentação cita 17 testes automatizados, mas lista apenas três arquivos de teste.' },
              { title: 'Duração da aula', desc: 'Há planos com 40 e com 45 minutos. As cinco etapas somam 35 a 45 min. Fixar 40 minutos.' },
              { title: 'Modelos de IA', desc: 'Aparecem Gemini, Claude 3.7 e GPT-4o; o código usa um nome fixo. Definir modelo, versão e plano de substituição.' },
              { title: 'Preço do Pro', desc: 'R$ 29, 39,90 e 49,90 em versões diferentes.' },
              { title: 'Etapas do wizard', desc: '4, 11, 12 e 14 etapas aparecem em documentos distintos (V1 vs V2).' },
              { title: 'Dados do mercado', desc: 'O cálculo de R$ 1,68 bilhão assume 100% pagando R$ 50/mês. É teto teórico, não mercado alcançável.' },
              { title: 'Normas citadas', desc: 'IN SME 11/2026 e 12/2026 devem ser conferidas no texto oficial. A IA não pode ser fonte de citação normativa.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-amber-50 rounded-xl p-4 border border-amber-100">
                <span className="w-6 h-6 rounded-full bg-amber-200 text-amber-800 flex items-center justify-center text-xs font-bold shrink-0">
                  {i + 1}
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{item.title}</h4>
                  <p className="text-xs text-gray-600 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risks */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-red-600" /> Riscos principais
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <RiskCard
              title="Escopo excessivo"
              description="O documento listava mais de 150 públicos. Isso dilui o produto. Manter professor da rede pública, coordenação e redes municipais."
              level="alto"
            />
            <RiskCard
              title="Confiança curricular"
              description="A promessa 'tudo da BNCC foi contemplado' só é verdadeira com a matriz de rastreabilidade e as edições oficiais dos Cadernos."
              level="alto"
            />
            <RiskCard
              title="Imagens da web"
              description="Buscar e incorporar imagens traz risco de direitos autorais. Usar só bancos com licença registrada e guardar autor, licença e link."
              level="médio"
            />
            <RiskCard
              title="Dados de estudantes (LGPD)"
              description="Uploads, fichas individuais e conselho de classe tratam dados pessoais e de saúde. Exigem base legal, minimização e política de retenção."
              level="alto"
            />
            <RiskCard
              title="Dependência de créditos"
              description="O bloqueio por créditos do plano gratuito já interrompeu uma refatoração. Código e prompts devem estar em repositório próprio."
              level="médio"
            />
            <RiskCard
              title="Modelo comercial"
              description="Professor da rede pública raramente paga assinatura individual. A receita realista vem de escola, DRE ou secretaria."
              level="alto"
            />
          </div>
        </div>

        {/* Suggestions */}
        <div className="bg-gradient-to-br from-primary-50 to-emerald-50 rounded-2xl p-8 border border-primary-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-600" /> Sugestões (em ordem de prioridade)
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Congelar o contrato curricular (Fase 0). Cadastrar eixos e BNCC oficiais por componente, eliminar fallback sintético.',
              'Reconciliar a numeração de requisitos em uma planilha única (ID, módulo, estado, prioridade, critério de aceite).',
              'Fazer o piloto do 6º ano, 1º bimestre, com uma turma, antes de detalhar os demais bimestres.',
              'Reescrever cada aula do piloto com fonte e conteúdo específicos, em vez de preencher todas as 2.208 de uma vez.',
              'Colocar acessibilidade na lista de materiais de cada aula, não só em observações finais.',
              'Criar o catálogo de materiais antes das automações: autoria, data, direitos, acessibilidade e vínculo com a aula.',
              'Separar produto e conteúdo. O módulo C é conteúdo curricular; tratar como biblioteca que alimenta A e B.',
              'Medir o que importa: tempo economizado, taxa de edição, erros de BNCC detectados, uso em sala.',
              'Revisão humana obrigatória: professor aprova gabarito antes de exportar; mostrar o que é IA vs fonte.',
              'Proteger o repositório e os dados: Git próprio, backups testados, variáveis de ambiente fora do código.',
            ].map((suggestion, i) => (
              <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <span className="w-6 h-6 rounded-full bg-primary-500 text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {i + 1}
                </span>
                <p className="text-sm text-gray-700">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StrengthCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-green-50 rounded-xl p-5 border border-green-100">
      <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-green-500" />
        {title}
      </h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

function RiskCard({ title, description, level }: { title: string; description: string; level: string }) {
  const levelColors: Record<string, string> = {
    alto: 'bg-red-100 text-red-700',
    médio: 'bg-amber-100 text-amber-700',
    baixo: 'bg-green-100 text-green-700',
  };

  return (
    <div className="bg-red-50 rounded-xl p-5 border border-red-100">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <span className={`text-xs font-medium rounded-full px-2 py-0.5 ${levelColors[level]}`}>{level}</span>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
