import { Bot, MessageSquare, Zap, BarChart3, ArrowRight, CheckCircle2, Phone } from 'lucide-react';

function App() {
  return (
    <div className="relative w-full min-h-screen">
      {/* Background decorations */}
      <div className="bg-glow top-0 left-[-20%]"></div>
      <div className="bg-glow bg-glow-purple top-[40%] right-[-10%]"></div>

      {/* Navigation */}
      <nav className="container py-6 flex justify-between items-center relative z-10 animate-fade-in">
        <div className="flex items-center gap-2">
          <Bot className="text-primary-green" size={32} />
          <span className="text-xl font-bold tracking-tight">Auto<span className="text-primary-green">Whats</span></span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-secondary">
          <a href="#solucoes" className="hover:text-primary transition-colors">Soluções</a>
          <a href="#beneficios" className="hover:text-primary transition-colors">Benefícios</a>
          <a href="#resultados" className="hover:text-primary transition-colors">Resultados</a>
        </div>
        <a href="#contato" className="btn btn-secondary glass-pill px-6 py-2 text-sm">
          Falar com Especialista
        </a>
      </nav>

      {/* Hero Section */}
      <main className="container pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 glass-pill px-4 py-2 w-max text-sm text-primary-green font-medium mb-4">
              <span className="w-2 h-2 rounded-full bg-primary-green animate-pulse"></span>
              Automação Inteligente de Vendas
            </div>
            <h1 className="text-5xl md:text-6xl font-bold">
              Multiplique suas vendas no <span className="text-gradient-green">WhatsApp</span> no piloto automático.
            </h1>
            <p className="text-lg text-secondary max-w-xl">
              Transforme seu WhatsApp em uma máquina de vendas 24/7. Atenda milhares de clientes simultaneamente, qualifique leads e feche vendas sem esforço humano.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#contato" className="btn btn-primary">
                <MessageSquare size={20} />
                Quero Automatizar meu Negócio
              </a>
              <a href="#solucoes" className="btn btn-secondary hidden md:inline-flex">
                Conhecer Soluções
              </a>
            </div>
          </div>
          
          <div className="relative animate-fade-in delay-200 hidden lg:block">
            {/* Abstract visual representation of a phone / dashboard */}
            <div className="glass-panel p-6 w-full max-w-md ml-auto relative">
              <div className="flex justify-between items-center border-b border-border-glass pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-green flex items-center justify-center">
                    <Bot size={20} color="#000" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Assistente IA</h3>
                    <p className="text-xs text-primary-green">Online agora</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="bg-bg-darker rounded-lg p-3 text-sm max-w-[80%] self-start border border-border-glass">
                  Olá! Como posso ajudar a escalar o seu negócio hoje?
                </div>
                <div className="bg-primary-green rounded-lg p-3 text-sm max-w-[80%] self-end text-black font-medium">
                  Gostaria de automatizar meu atendimento e vendas.
                </div>
                <div className="bg-bg-darker rounded-lg p-3 text-sm max-w-[80%] self-start border border-border-glass relative">
                  Perfeito! Nossa IA pode aumentar suas conversões em até 300%. Vamos começar?
                  <div className="absolute -right-2 -bottom-2 bg-accent-purple rounded-full p-1 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    <Zap size={14} />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -left-12 bottom-12 glass-panel p-4 flex items-center gap-4 animate-fade-in delay-300">
              <div className="bg-primary-green-glow p-3 rounded-xl border border-primary-green/30">
                <BarChart3 className="text-primary-green" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">+240%</p>
                <p className="text-xs text-secondary">Aumento em vendas</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features / Services Section */}
      <section id="solucoes" className="container py-20 relative z-10">
        <div className="text-center mb-12 animate-fade-in delay-100">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Serviços Completos de Automação</h2>
          <p className="text-secondary max-w-2xl mx-auto">Desenvolvemos fluxos inteligentes e personalizados para cada etapa do seu funil de vendas, garantindo a melhor experiência para o seu cliente.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <MessageSquare size={28} className="text-primary-green" />,
              title: "Atendimento 24/7",
              desc: "Nunca mais perca uma venda por demora no atendimento. Respostas instantâneas a qualquer hora do dia ou da noite."
            },
            {
              icon: <Zap size={28} className="text-accent-purple" />,
              title: "Qualificação de Leads",
              desc: "A automação faz as perguntas certas e envia para sua equipe apenas os clientes quentes e prontos para comprar."
            },
            {
              icon: <Bot size={28} className="text-accent-blue" />,
              title: "Integração com IA",
              desc: "Chatbots que enviam áudios, imagens e conversam de forma humanizada, parecendo um vendedor real da sua equipe."
            }
          ].map((feature, idx) => (
            <div key={idx} className={`glass-panel p-8 hover:-translate-y-2 transition-transform duration-300 animate-fade-in delay-${(idx+1)*100}`}>
              <div className="mb-6 bg-bg-glass w-14 h-14 rounded-2xl flex items-center justify-center border border-border-glass">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-secondary text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="container py-20 relative z-10">
        <div className="glass-panel p-10 md:p-14 overflow-hidden relative">
          <div className="bg-glow bg-glow-purple opacity-30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="grid lg:grid-cols-2 gap-12 relative z-10">
            <div>
              <h2 className="text-3xl font-bold mb-6">Por que investir em automação de WhatsApp?</h2>
              <p className="text-secondary mb-8">
                O WhatsApp é o canal de comunicação mais utilizado no Brasil. Estar presente onde seu cliente está, com eficiência e agilidade, é o diferencial entre fechar negócio ou perder para a concorrência.
              </p>
              
              <div className="flex flex-col gap-4">
                {[
                  "Redução de custos operacionais com atendimento",
                  "Recuperação automática de carrinhos e boletos",
                  "Agendamentos e lembretes integrados ao calendário",
                  "Disparo de campanhas promocionais de alto engajamento"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary-green shrink-0" size={20} />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-center">
              <div className="w-full h-full min-h-[300px] border border-border-glass rounded-2xl bg-bg-dark flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-green/10 to-transparent"></div>
                <h3 className="text-4xl font-bold text-gradient-green mb-2">98%</h3>
                <p className="text-sm text-secondary font-medium mb-8">Taxa média de abertura no WhatsApp</p>
                <div className="h-2 w-full bg-bg-glass rounded-full overflow-hidden">
                  <div className="h-full bg-primary-green w-[98%] shadow-[0_0_10px_#25D366]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="container py-20 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Pronto para revolucionar seu atendimento?</h2>
        <p className="text-lg text-secondary max-w-2xl mx-auto mb-10">
          Chegou a hora de parar de perder tempo com tarefas repetitivas e focar na estratégia do seu negócio. Fale com um de nossos especialistas.
        </p>
        <a href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20a%20automação%20para%20meu%20negócio!" target="_blank" rel="noopener noreferrer" className="btn btn-primary text-lg px-8 py-4">
          <Phone size={24} />
          Agendar Consultoria Gratuita
          <ArrowRight className="ml-2" size={20} />
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-glass mt-12 py-8 relative z-10">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted">
          <div className="flex items-center gap-2">
            <Bot size={20} />
            <span className="font-bold text-white">AutoWhats</span>
          </div>
          <p>© 2026 AutoWhats. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
