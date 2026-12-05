import { Fab } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import { WHATSAPP_URL, INSTAGRAM_URL } from "../constants/links";

export default function FloatingButtons() {
  return (
    <div className="floating-buttons">
      <Fab size="medium" aria-label="WhatsApp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" sx={{ bgcolor: "#14854d", color: "#fff", "&:hover": { bgcolor: "#09673a" } }}><WhatsAppIcon /></Fab>
      <Fab size="medium" aria-label="Instagram" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" sx={{ bgcolor: "#b62c68", color: "#fff", "&:hover": { bgcolor: "#922052" } }}><InstagramIcon /></Fab>
    </div>
  );
}
