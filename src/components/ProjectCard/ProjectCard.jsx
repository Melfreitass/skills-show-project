import { Link } from 'react-router-dom';
import styles from './ProjectCard.module.css';

function ProjectCard({ projeto }) {
  return (
    <article className={styles.card}>
      <div className={styles.imagem}>
        {projeto.capaUrl ? (
          <img src={projeto.capaUrl} alt={projeto.titulo} />
        ) : (
          <div className={styles.semImagem}>SkillsShow</div>
        )}
      </div>

      <div className={styles.conteudo}>
        <span className={styles.categoria}>
          {projeto.categoria}
        </span>

        <h3>{projeto.titulo}</h3>

        <p>{projeto.descricao}</p>

        <Link
          to={`/projetos/${projeto.id}`}
          className={styles.botao}
        >
          Ver projeto
        </Link>
      </div>
    </article>
  );
}

export default ProjectCard;