
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';

import api from '../../services/api';
import { obterAluno } from '../../services/auth';

import styles from './ProjectCard.module.css';

function ProjectCard({ projeto }) {
  const [aluno, setAluno] = useState(() => obterAluno());
  const [excluindo, setExcluindo] = useState(false);

  useEffect(() => {
    function atualizarAluno() {
      setAluno(obterAluno());
    }

    window.addEventListener('auth-change', atualizarAluno);

    return () => {
      window.removeEventListener('auth-change', atualizarAluno);
    };
  }, []);

  async function excluirProjeto() {
    const confirmar = window.confirm(
      `Tem certeza que deseja excluir o projeto "${projeto.titulo}"?`
    );

    if (!confirmar) return;

    try {
      setExcluindo(true);

      await api.delete(`/projetos/${projeto.id}`);

      alert('Projeto excluído com sucesso!');
      window.location.reload();
    } catch (error) {
      console.error('Erro ao excluir projeto:', error);
      alert(
        error.response?.data?.error || 'Não foi possível excluir o projeto.'
      );
    } finally {
      setExcluindo(false);
    }
  }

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

        <div className={styles.acoes}>
          <Link
            to={`/projetos/${projeto.id}`}
            className={styles.botao}
          >
            Ver projeto
          </Link>

          {aluno && (
            <div className={styles.acoesAluno}>
              <Link
                to={`/projetos/${projeto.id}/editar`}
                className={styles.botaoEditar}
                title="Editar projeto"
              >
                <Pencil size={16} />
              </Link>

              <button
                type="button"
                className={styles.botaoExcluir}
                onClick={excluirProjeto}
                disabled={excluindo}
                title="Excluir projeto"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
