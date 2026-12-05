import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import DesktopWindowsOutlinedIcon from "@mui/icons-material/DesktopWindowsOutlined";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import DiamondOutlinedIcon from "@mui/icons-material/DiamondOutlined";
import AirIcon from "@mui/icons-material/Air";

const benefits = [
  { icon: VisibilityOutlinedIcon, title: "Visão mais nítida", detail: "em todas as direções" },
  { icon: DesktopWindowsOutlinedIcon, title: "Conforto", detail: "para o uso de telas" },
  { icon: GpsFixedIcon, title: "Precisão", detail: "no seu grau" },
  { icon: DiamondOutlinedIcon, title: "Qualidade", detail: "superior" },
  { icon: AirIcon, title: "Lentes", detail: "mais leves e finas" },
];

export default function Benefits() {
  return (
    <section className="benefits" aria-label="Benefícios das lentes PRO-X">
      <ul className="container benefit-grid">
        {benefits.map(({ icon: Icon, title, detail }) => (
          <li key={title}><Icon aria-hidden="true" /><strong>{title}</strong><span>{detail}</span></li>
        ))}
      </ul>
    </section>
  );
}
