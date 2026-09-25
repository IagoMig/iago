import { SigilDivider } from '../ui/SigilMark';

const stages = [
  { title: 'Entender o contexto', text: 'O ponto de partida é o problema: quem usa, o que precisa acontecer e quais limitações precisam ser consideradas.', detail: 'Objetivos · Fluxos · Prioridades' },
  { title: 'Desenhar a experiência', text: 'Organizar conteúdo, navegação e estados da interface para transformar uma ideia em uma experiência clara.', detail: 'Interface · Responsividade · Interações' },
  { title: 'Conectar as partes', text: 'Integrar a interface à lógica da aplicação, aos dados e aos serviços que sustentam a operação.', detail: 'Componentes · APIs · Dados' },
  { title: 'Refinar e evoluir', text: 'Revisar os fluxos, cuidar da performance e preparar uma base que possa acompanhar as próximas necessidades.', detail: 'Validação · Performance · Manutenção' },
];

export function Approach() {
  return (
    <section id="approach" className="portfolio-section relative z-20 py-16 sm:py-24 px-6 sm:px-12 max-w-7xl mx-auto" aria-labelledby="approach-title">
      <SigilDivider />
      <div className="section-intro"><div><p className="section-index">03 / DA IDEIA À INTERFACE</p><h2 id="approach-title" className="section-title">Cada detalhe<br /><span className="metallic-text">tem uma função.</span></h2></div><p className="section-description">Uma boa experiência nasce do encontro entre intenção visual, clareza de uso e estrutura técnica.</p></div>
      <ol className="approach-grid">{stages.map((stage, i) => <li key={stage.title}><span className="approach-number">0{i + 1}</span><h3>{stage.title}</h3><p>{stage.text}</p><span className="approach-detail">{stage.detail}</span></li>)}</ol>
      <div className="project-invitation"><div><p className="card-eyebrow">TEM UMA IDEIA EM MENTE?</p><p>Vamos entender o que ela pode se tornar.</p></div><a href="#contact">Conversar sobre um projeto <span aria-hidden="true">↗</span></a></div>
    </section>
  );
}
