import React from "react";
import { motion } from "framer-motion";
import "./Ideia.css";

export default function Ideia() {
  const textParagraphs = [
    `A ideia nasceu da observação de aromas naturais e da possibilidade de reproduzi-los de forma sustentável através de microrganismos. Desde os primeiros estudos, percebemos que era possível unir biotecnologia avançada e conhecimento científico para criar soluções inovadoras, capazes de replicar aromas de frutas e flores com alta fidelidade. Nosso objetivo é transformar conhecimento científico em soluções práticas e inovadoras, promovendo produtos que aliam naturalidade, qualidade e sustentabilidade.`,
    `Ao longo do desenvolvimento da ideia, exploramos diferentes microrganismos, técnicas de biossíntese e metodologias de extração de compostos aromáticos, sempre com foco na segurança, eficiência e respeito ao meio ambiente. A inspiração vem da natureza, mas a execução é guiada pela ciência e tecnologia, buscando trazer benefícios reais para a indústria de alimentos, cosméticos e fragrâncias.`,
    `Nosso compromisso é gerar inovação que impacte positivamente o mercado e proporcione experiências sensoriais únicas, transformando aromas naturais em soluções acessíveis, sustentáveis e de alta qualidade.`
  ];

  return (
    <section className="ideia">
      <div className="section-ideia">
        {textParagraphs.map((para, index) => (
          <motion.div
            key={index}
            className="ideia-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: index * 0.3 }}
          >
            {index === 0 && <h2>Como surgiu a ideia</h2>}
            <p>{para}</p>
          </motion.div>
        ))}
      </div>

      <div className="ideia-icon">?</div>
    </section>
  );
}
