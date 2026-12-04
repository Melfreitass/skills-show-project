import { Link } from 'react-router-dom';
import { UserRound } from 'lucide-react';
import styles from './StudentCard.module.css';

function StudentCard({ aluno }) {
  return (
    <article className={styles.card}>
      <div className={styles.foto}>
        {aluno.fotoUrl ? (
          <img src={aluno.fotoUrl} alt={aluno.nome} />
        ) : (
          <UserRound size={38} />
        )}
      </div>

      <div className={styles.info}>
        <h3>{aluno.nome}</h3>

        <p>{aluno.turma || 'Turma não informada'}</p>

        <Link to={`/aluno/${aluno.id}`} className={styles.botao}>
          Ver perfil
        </Link>
      </div>
    </article>
  );
}

export default StudentCard;