import { motion } from "framer-motion";
import { Link } from "react-scroll";
import "./Navbar.css";

export default function Navbar() {
  const menu = [
    { name: "Projeto", href: "projeto" },
    { name: "Pesquisa", href: "pesquisa" },
    { name: "Produto", href: "produto" },
    { name: "Mercado", href: "mercado" },
    { name: "Desafios", href: "desafios" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="navbar"
    >
      <div className="navbar-container">
        <h1 className="navbar-logo">MicroArome</h1>
        <div className="navbar-menu">
          {menu.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              smooth={true}
              duration={500}
              offset={-80}
              className="navbar-link"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
