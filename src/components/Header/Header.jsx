import { Link, useLocation } from 'react-router-dom';
import { Search, UserRound } from 'lucide-react';
import styles from './Header.module.css';

function Header() {
  const location = useLocation();

  const links = [
    { nome: 'Início', caminho: '/' },
    { nome: 'Explorar talentos', caminho: '/explorar' },
    { nome: 'Projetos', caminho: '/projetos' },
    { nome: 'Programação', caminho: '/programacao' },
    { nome: 'Avisos', caminho: '/avisos' },
  ];

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Skills<span>Show</span>
      </Link>

      <nav className={styles.nav}>
        {links.map((link) => (
          <Link
            key={link.caminho}
            to={link.caminho}
            className={
              location.pathname === link.caminho
                ? styles.ativo
                : styles.link
            }
          >
            {link.nome}
          </Link>
        ))}
      </nav>

      <div className={styles.acoes}>
        <Link to="/explorar" className={styles.buscar} aria-label="Explorar talentos">
          <Search size={20} />
        </Link>

        <Link to="/meu-perfil" className={styles.perfil} aria-label="Meu perfil">
          <UserRound size={20} />
        </Link>
      </div>
    </header>
  );
}

export default Header;