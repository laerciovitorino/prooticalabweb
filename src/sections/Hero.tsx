import { Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import heroPhoto from "../assets/hero-pro-x.webp";
import Wave from "../components/Wave";

export default function Hero() {
  return (
    <section id="hero" className="hero dark-section" aria-labelledby="hero-title">
      <div className="hero-orbit" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow light-eyebrow"><span className="eyebrow-dot" /> Tecnologia óptica de alta performance</span>
          <h1 id="hero-title"><span className="hero-intro">Lentes digitais</span><span className="hero-freeform">Free Form</span><span className="hero-prox">PRO-X</span></h1>
          <p>Mais nitidez, mais conforto,<br className="desktop-break" /> mais <strong>qualidade visual.</strong></p>
          <Button className="hero-cta" variant="contained" href="#technology" endIcon={<ArrowForwardIcon />}>Conheça a tecnologia</Button>
        </div>
        <div className="hero-visual">
          <img src={heroPhoto} alt="Mulher sorrindo com óculos de armação escura e lentes com reflexos azulados" fetchPriority="high" width="504" height="553" />
        </div>
      </div>
      <Wave light="#f5fbff" />
    </section>
  );
}
