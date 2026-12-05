import ChildCareOutlinedIcon from "@mui/icons-material/ChildCareOutlined";
import FaceOutlinedIcon from "@mui/icons-material/FaceOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import ElderlyOutlinedIcon from "@mui/icons-material/ElderlyOutlined";
import logo from "../assets/logo-pro-otica.webp";

const audiences = [
  { title: "Crianças", icon: ChildCareOutlinedIcon },
  { title: "Jovens", icon: FaceOutlinedIcon },
  { title: "Adultos", icon: PersonOutlineOutlinedIcon },
  { title: "Melhor idade", icon: ElderlyOutlinedIcon },
];

export default function Audience() {
  return (
    <section className="audience section" aria-labelledby="audience-title">
      <div className="container audience-grid">
        <div>
          <span className="eyebrow">Para cada fase da vida</span>
          <h2 id="audience-title">Lentes para <span>todos os públicos</span></h2>
          <p>Qualidade PRO-X em todas as fases da vida.</p>
          <ul className="audience-list">
            {audiences.map(({ title, icon: Icon }) => <li key={title}><div className="audience-icon"><Icon aria-hidden="true" /></div><strong>{title}</strong></li>)}
          </ul>
        </div>
        <div className="audience-brand">
          <img src={logo} alt="Pró-Ótica Produtos Ópticos" loading="lazy" width={640} height={410} style={{ height: "auto" }} decoding="async" />
          <p>Sua visão em boas mãos!</p>
          <span aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
