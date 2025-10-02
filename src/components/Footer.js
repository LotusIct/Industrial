import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3 className="footer-title">Laboratório de Microbiologia Industrial</h3>
        <p className="footer-text">
          Telefone: <a href="tel:+5511999999999">+55 (21) 2560-8344</a><br/>
          Centro de Ciências da Saúde (CCS) <br></br> Bloco I – Cidade Universitária – Fundão 
        </p>
      </div>
      <p className="footer-copy">&copy; 2025 Michaela Galbiati. Todos os direitos reservados.</p>
    </footer>
  );
}
