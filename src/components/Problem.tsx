import { AlertCircle, Clock, MapPin, Users, Lightbulb, Shield, BookOpen, Heart } from 'lucide-react';

export default function Problem() {
  return (
    <section id="problem" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-red-50 text-red-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <AlertCircle className="w-4 h-4" /> O Problema
          </span>
          <h2 className="section-title">Por que o Gerador Edu Plus existe?</h2>
          <p className="section-subtitle mx-auto">
            Professores da rede pública enfrentam desafios reais que impactam diretamente a qualidade do ensino.
          </p>
        </div>

        {/* Problems */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <ProblemCard
            icon={<Clock className="w-6 h-6" />}
            title="Sobrecarga docente"
            description="5 a 15 horas semanais elaborando e formatando atividades e avaliações. Tempo que poderia ser dedicado ao planejamento pedagógico e à atenção individual aos estudantes."
            color="red"
          />
          <ProblemCard
            icon={<BookOpen className="w-6 h-6" />}
            title="Desalinhamento curricular"
            description="Ferramentas genéricas de IA não vinculam o material à BNCC nem ao Currículo da Cidade de São Paulo, gerando conteúdo desconectado da realidade escolar."
            color="orange"
          />
          <ProblemCard
            icon={<Users className="w-6 h-6" />}
            title="Pouca inclusão real"
            description="Poucas ferramentas entregam adaptações DUA com apoio visual de qualidade para estudantes com TEA, TDAH, dislexia, deficiência intelectual e baixa visão."
            color="yellow"
          />
          <ProblemCard
            icon={<AlertCircle className="w-6 h-6" />}
            title="Alucinação pedagógica"
            description="Modelos de IA inventam códigos de habilidades ou desvirtuam objetivos do ano, comprometendo a validade curricular do material produzido."
            color="purple"
          />
        </div>

        {/* Principles */}
        <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              <Heart className="w-4 h-4" /> DNA Pedagógico
            </span>
            <h3 className="text-2xl font-bold text-gray-900">Princípios obrigatórios de todo material</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PrincipleCard
              icon={<MapPin className="w-5 h-5" />}
              title="Contextualização territorial"
              description="Conteúdo ligado à cidade de São Paulo, ao território da escola, às periferias e aos direitos humanos."
            />
            <PrincipleCard
              icon={<Users className="w-5 h-5" />}
              title="Transversalidade e diversidade"
              description="Integração dos Cadernos da Cidade (Antirracista, Imigrante, Povos Originários) e Comunicação Não Violenta."
            />
            <PrincipleCard
              icon={<Lightbulb className="w-5 h-5" />}
              title="Perspectiva emancipadora"
              description="A disciplina como ferramenta para ler e transformar o mundo — inspiração freireana."
            />
            <PrincipleCard
              icon={<Shield className="w-5 h-5" />}
              title="Linguagem e acessibilidade"
              description="Texto claro, adaptado à heterogeneidade, com foco em defasagem e necessidades específicas (DUA)."
            />
            <PrincipleCard
              icon={<BookOpen className="w-5 h-5" />}
              title="Regra de ouro da avaliação"
              description="Toda atividade diagnostica 3 níveis (Básico, Intermediário, Avançado). Toda avaliação acompanha rubrica."
            />
            <PrincipleCard
              icon={<Heart className="w-5 h-5" />}
              title="Diversidade protagonista"
              description="Imagens com diversidade étnico-racial, pessoas com deficiência e migrantes representados com dignidade."
            />
          </div>
        </div>

        {/* Users */}
        <div className="mt-16">
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Públicos</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <UserCard
              priority="Primário"
              title="Professores"
              description="Ensino Fundamental (1º ao 9º ano), EJA, AEE e reforço/recuperação."
              color="primary"
            />
            <UserCard
              priority="Secundário"
              title="Gestão pedagógica"
              description="Coordenação pedagógica, direção, supervisão e DRE (relatórios e padronização)."
              color="accent"
            />
            <UserCard
              priority="Futuro"
              title="Formação e redes"
              description="Formação docente, redes municipais e educação não formal (não prioritário)."
              color="warm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemCard({ icon, title, description, color }: { icon: React.ReactNode; title: string; description: string; color: string }) {
  const colors: Record<string, string> = {
    red: 'bg-red-50 border-red-200 text-red-600',
    orange: 'bg-orange-50 border-orange-200 text-orange-600',
    yellow: 'bg-amber-50 border-amber-200 text-amber-600',
    purple: 'bg-purple-50 border-purple-200 text-purple-600',
  };

  return (
    <div className={`rounded-2xl border p-6 ${colors[color]} transition-all hover:shadow-lg hover:-translate-y-1`}>
      <div className="mb-4">{icon}</div>
      <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function PrincipleCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
      <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 mb-3">
        {icon}
      </div>
      <h4 className="font-semibold text-gray-900 mb-2">{title}</h4>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function UserCard({ priority, title, description, color }: { priority: string; title: string; description: string; color: string }) {
  const colors: Record<string, string> = {
    primary: 'bg-primary-50 border-primary-200',
    accent: 'bg-accent-50 border-accent-200',
    warm: 'bg-warm-50 border-warm-200',
  };

  const badgeColors: Record<string, string> = {
    primary: 'bg-primary-100 text-primary-700',
    accent: 'bg-accent-100 text-accent-700',
    warm: 'bg-warm-100 text-warm-700',
  };

  return (
    <div className={`rounded-xl border p-5 ${colors[color]}`}>
      <span className={`inline-block text-xs font-semibold rounded-full px-3 py-1 mb-3 ${badgeColors[color]}`}>
        {priority}
      </span>
      <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
