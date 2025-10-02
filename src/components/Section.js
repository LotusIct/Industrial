import React from "react";
import { motion } from "framer-motion";
import "./Section.css";

const Section = ({ id,title, description, image, reverse, tag }) => {
  return (
    <motion.section
    id={id}
      className={`section ${reverse ? "reverse" : ""}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="text">
        <span className="tag">{tag}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="image">
        <img src={image} alt={title} />
      </div>
    </motion.section>
  );
};

export default Section;
