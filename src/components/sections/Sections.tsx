function Placeholder({ id, title }: { id: string; title: string }) {
  return <section className="placeholder" id={id}><h2>{title}</h2></section>
}
export const About = () => <Placeholder id="sobre" title="Sobre" />
export const Skills = () => <Placeholder id="skills" title="Skills" />
export const Portfolio = () => <Placeholder id="portfolio" title="Portfólio" />
export const Contact = () => <Placeholder id="contato" title="Contato" />
