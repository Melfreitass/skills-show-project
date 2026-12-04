import styles from './SkillTag.module.css';

function SkillTag({ habilidade }) {
  return (
    <div className={styles.tag}>
      <span className={styles.nome}>{habilidade.nome}</span>

      {habilidade.categoria && (
        <span className={styles.categoria}>
          {habilidade.categoria.replaceAll('_', ' ')}
        </span>
      )}
    </div>
  );
}

export default SkillTag;