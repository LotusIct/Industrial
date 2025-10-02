import React from "react";
import { motion } from "framer-motion";
import "./Sobre.css";

export default function Sobre() {
  return (
    <section className="sobre">
      <div className="sobre-container">
        <motion.h2
          className="sobre-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Sobre o Laboratório
        </motion.h2>

        <motion.p
          className="sobre-text"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          Nosso laboratório, fundado em 2015, é especializado em microrganismos
          biossintetizantes de aromas frutais, com uma trajetória marcada pela pesquisa
          inovadora e comprometimento com a qualidade. Desde a sua criação, temos como missão
          transformar conhecimento científico em soluções práticas e sustentáveis, unindo
          biotecnologia avançada e aromas naturais para diversas aplicações.
        </motion.p>

        <motion.p
          className="sobre-text"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          Ao longo dos anos, desenvolvemos metodologias exclusivas de cultivo e síntese de
          compostos aromáticos, sempre respeitando critérios de segurança e sustentabilidade.
          Nossa equipe multidisciplinar combina expertise em microbiologia, química e
          tecnologia de alimentos para oferecer produtos e insights que atendem às necessidades
          do mercado, estimulando a inovação em setores como alimentos, cosméticos e fragrâncias.
        </motion.p>

        <motion.p
          className="sobre-text"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        >
          Nosso compromisso é gerar ciência aplicada de excelência, promovendo soluções que
          aliam tecnologia, naturalidade e responsabilidade ambiental, consolidando nossa posição
          como referência em biossíntese de aromas frutais.
        </motion.p>
      </div>
    </section>
  );
}
