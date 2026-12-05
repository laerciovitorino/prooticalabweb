import essilor from "../assets/logo-essilor.webp";
import hoya from "../assets/logo-hoya.webp";
import transitions from "../assets/logo-transitions.webp";
import proX from "../assets/lentes-pro-x.webp";
import steelBlue from "../assets/steel-blue.webp";
import steelGreen from "../assets/steel-green.webp";

const brands = [
  { name: "Essilor", image: essilor },
  { name: "Hoya", image: hoya },
  { name: "Transitions", image: transitions },
  { name: "PRO-X", image: proX },
  { name: "Steel Blue", image: steelBlue },
  { name: "Steel Green", image: steelGreen },
];

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="about section" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div>
            <span className="eyebrow">Quem somos</span>
            <h2 id="about-title">Sua visão em <span>boas mãos.</span></h2>
          </div>
          <div className="about-copy">
            <p>Nosso laboratório é especializado no fornecimento de lentes para óculos, atuando com marcas renomadas como PRO-X, Steel Blue, Steel Green e Transitions.</p>
            <p>Com uma equipe qualificada e atenção aos detalhes, trabalhamos para oferecer tecnologia, confiança, precisão e excelência em cada lente produzida.</p>
          </div>
        </div>
        <div className="brands-heading">Marcas com as quais trabalhamos</div>
        <ul className="brands-grid">
          {brands.map(brand => <li key={brand.name}><img src={brand.image} alt={brand.name} loading="lazy" decoding="async" /></li>)}
        </ul>
      </div>
    </section>
  );
}
