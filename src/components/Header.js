import { motion } from "framer-motion";
import "./Header.css";

// Substitua 'laboratorio.png' pelo caminho da sua imagem real
import labImage from "../assets/inicial.png";

export default function Header() {
  return (
    <header className="header">
      {/* Fundo com imagem */}
      <div
        className="header-video-simulated"
        style={{ backgroundImage: `url(${labImage})` }}
      ></div>

      <div className="header-content">
        <motion.h3
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="header-title"
        >
          Microrganismos biossintetizantes de aromas frutais
        </motion.h3>

        <motion.h6
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="header-subtitle"
        >
          Laboratório de Microbiologia Industrial
        </motion.h6>

        <div className="header-line"></div>
      </div>
    </header>
  );
}
