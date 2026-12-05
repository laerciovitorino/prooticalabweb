import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import lensPhoto from "../assets/free-form-pro-x.webp";
import Wave from "../components/Wave";

const features = ["Campos visuais mais amplos", "Adaptação mais rápida", "Imagem mais estável e confortável"];

export default function Technology() {
  return (
    <section id="technology" className="technology dark-section" aria-labelledby="tech-title">
      <div className="container technology-grid">
        <div className="lens-visual"><img src={lensPhoto} alt="Ilustração de uma lente com paisagem de montanhas, lago e efeitos luminosos azuis" loading="lazy" width="535" height="283" /></div>
        <div>
          <span className="eyebrow light-eyebrow">Precisão em cada detalhe</span>
          <h2 id="tech-title">Tecnologia <em>PRO-X</em></h2>
          <p>Lentes digitais de alta performance, com design <strong>Free Form</strong> que se adapta à sua visão.</p>
          <ul className="feature-list">
            {features.map(feature => <li key={feature}><CheckCircleRoundedIcon aria-hidden="true" />{feature}</li>)}
          </ul>
        </div>
      </div>
      <Wave light="#f5fbff" />
    </section>
  );
}
