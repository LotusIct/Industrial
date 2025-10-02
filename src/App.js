import React from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Sobre from "./components/Sobre";
import Ideia from "./components/Ideia";
import Section from "./components/Section";
import Footer from "./components/Footer";
import { sections } from "./data/sections";
function App() {
  return (
    <>
      <Navbar />
      <Header />
      <main>
        <Sobre />
        <Ideia />
       {sections.map((section, index) => (
          <Section
            key={section.id}
            id={section.id}
            title={section.title}
            description={section.text} // ajustando para o prop "description"
            image={section.image}
            reverse={index % 2 !== 0} // alterna a posição a cada seção
            tag={section.id.toUpperCase()}
          />
        ))}
      </main>
      <Footer />
    </>
  );
}

export default App;
