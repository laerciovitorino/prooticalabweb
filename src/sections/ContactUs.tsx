import { useSyncExternalStore } from "react";
import { Button, Chip } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { MAPS_URL, PHONE_URL, WHATSAPP_URL } from "../constants/links";

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Recife", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

function getOpenStatus(now = new Date()) {
  const parts = timeFormatter.formatToParts(now);
  const getPart = (type: string) => parts.find(part => part.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(getPart("weekday"));
  const minutes = Number(getPart("hour")) * 60 + Number(getPart("minute"));
  const opening = 7 * 60 + 30;
  const closing = day === 6 ? 11 * 60 : 17 * 60 + 30;
  const isOpen = day !== 0 && minutes >= opening && minutes < closing;
  let remaining: number;
  if (isOpen) remaining = closing - minutes;
  else if (day !== 0 && minutes < opening) remaining = opening - minutes;
  else remaining = (day === 6 ? 2 : 1) * 1440 - minutes + opening;
  const timeText = `${isOpen ? "Fecha" : "Abre"} em ${Math.floor(remaining / 60)}h ${remaining % 60}m`;
  return { open: isOpen, timeText };
}

function subscribeToClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(timer);
}

const getClockSnapshot = () => Math.floor(Date.now() / 30_000);
const getServerClockSnapshot = () => null;

export default function ContactUs() {
  const clock = useSyncExternalStore<number | null>(subscribeToClock, getClockSnapshot, getServerClockSnapshot);
  const status = clock === null ? null : getOpenStatus();


  return (
    <section id="contact-us" className="contact dark-section" aria-labelledby="contact-title">
      <div className="contact-wave" aria-hidden="true" />
      <div className="container contact-grid">
        <div className="contact-copy">
          <span className="eyebrow light-eyebrow">Estamos aqui para você</span>
          <h2 id="contact-title">Consulte nossos colaboradores</h2>
          <p>e descubra a diferença das lentes <em>PRO-X.</em></p>
          <Button className="hero-cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" variant="contained" startIcon={<WhatsAppIcon />}>Fale pelo WhatsApp</Button>
        </div>
        <div className="contact-card">
          <h3>Pró-Ótica Produtos Ópticos LTDA</h3>
          <div className="contact-row">
            <LocationOnOutlinedIcon />
            <div><strong>Endereço</strong><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">R. Venâncio Neiva, 117 - Centro, Campina Grande, PB, 58400-090</a></div>
          </div>
          <div className="contact-row">
            <AccessTimeOutlinedIcon />
            <div><strong>Horário de atendimento</strong><span>Segunda a sexta: 7:30 – 17:30</span><span>Sábado: 7:30 – 11:00</span><span>Domingo: Fechado</span>
              <Chip size="small" sx={{ mt: 1, maxWidth: "100%", fontWeight: 600 }} color={status?.open ? "success" : "default"} label={status ? `${status.open ? "Aberto" : "Fechado"} – ${status.timeText}` : "Consulte os horários acima"} />
              <small className="schedule-note">Horário regular de Campina Grande. Feriados podem variar.</small>
            </div>
          </div>
          <div className="contact-row">
            <PhoneOutlinedIcon />
            <div><strong>Telefone</strong><a href={PHONE_URL}>(83) 3341-5878</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
