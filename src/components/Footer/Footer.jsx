import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.conteudo}>
        <div className={styles.marca}>
          <Link to="/" className={styles.logo}>
            Skills<span>Show</span>
          </Link>

          <p>
            Descubra talentos. Compartilhe ideias.
          </p>
        </div>

        <div className={styles.links}>
          <h3>Navegação</h3>
          <Link to="/">Início</Link>
          <Link to="/explorar">Explorar talentos</Link>
          <Link to="/projetos">Projetos</Link>
          <Link to="/programacao">Programação</Link>
        </div>

        <div className={styles.contato}>
          <h3>Contato</h3>
          <a href="mailto:skillsshow@email.com">
            <Mail size={17} />
            Entre em contato
          </a>

          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
  Instagram
</a>
        </div>
      </div>

      <div className={styles.direitos}>
        © {new Date().getFullYear()} SkillsShow. Todos os direitos reservados.
      </div>
    </footer>
  );
}

export default Footer;