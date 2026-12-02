import { BookOpen, Sparkles, ArrowDown, GraduationCap, Brain, FileText } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-200 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span className="text-white/90 text-sm font-medium">Documento Mestre · Versão Consolidada · Novembro 2026</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-6 animate-slide-up leading-tight">
            Gerador Edu{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-emerald-200">
              Plus
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-white/80 max-w-4xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Plataforma com Inteligência Artificial que ajuda professores da rede pública de São Paulo
            a produzir, em minutos, atividades, avaliações e planos de aula alinhados à{' '}
            <strong className="text-white">BNCC</strong>, ao{' '}
            <strong className="text-white">Currículo da Cidade</strong> e ao{' '}
            <strong className="text-white">DUA</strong>.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <StatCard icon={<FileText className="w-5 h-5" />} value="16" label="Formatos de atividade" />
            <StatCard icon={<GraduationCap className="w-5 h-5" />} value="2.208" label="Aulas planejadas" />
            <StatCard icon={<Brain className="w-5 h-5" />} value="12" label="Etapas do wizard" />
            <StatCard icon={<BookOpen className="w-5 h-5" />} value="4" label="Anos (6º ao 9º)" />
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <a href="#modules" className="px-8 py-4 bg-white text-primary-800 font-bold rounded-xl hover:bg-primary-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5">
              Explorar o Projeto
            </a>
            <a href="#status" className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl hover:bg-white/20 transition-all">
              Ver Status Atual
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ArrowDown className="w-6 h-6 text-white/50" />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
      <div className="flex items-center justify-center text-yellow-300 mb-2">{icon}</div>
      <div className="text-3xl font-bold text-white">{value}</div>
      <div className="text-xs text-white/70 mt-1">{label}</div>
    </div>
  );
}
