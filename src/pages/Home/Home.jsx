
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lightbulb, UserRound } from 'lucide-react';

import api from '../../services/api';
import { obterAluno } from '../../services/auth';
import ProjectCard from '../../components/ProjectCard/ProjectCard';

import styles from './Home.module.css';

function Home() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [aluno, setAluno] = useState(() => obterAluno());

  useEffect(() => {
    function atualizarAluno() {
      setAluno(obterAluno());
    }

    window.addEventListener('auth-change', atualizarAluno);

    return () => {
      window.removeEventListener('auth-change', atualizarAluno);
    };
  }, []);

  useEffect(() => {
    async function buscarProjetos() {
      try {
        const resposta = await api.get('/projetos');

        const dados = resposta.data.projetos ?? resposta.data;
        setProjetos(Array.isArray(dados) ? dados : []);
      } catch (error) {
        console.error('Erro ao buscar projetos:', error);
        setErro('Não foi possível carregar os projetos.');
      } finally {
        setCarregando(false);
      }
    }

    buscarProjetos();
  }, []);

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.apresentacao}>
          <span className={styles.etiqueta}>
            Plataforma da Feira de Talentos
          </span>

          <h1>
            Skills-Show
            <span>Descubra talentos. Compartilhe ideias.</span>
          </h1>

          <p>
            Uma feira de talentos estudantil para conectar pessoas,
            apresentar projetos e inspirar novas ideias.
          </p>

          <div className={styles.botoes}>
            {aluno ? (
              <Link to="/meu-perfil" className={styles.botaoPrincipal}>
                <UserRound size={18} />
                Meu perfil
              </Link>
            ) : (
              <>
                <Link to="/login" className={styles.botaoPrincipal}>
                  Entrar
                  <ArrowRight size={18} />
                </Link>

                <Link to="/cadastro" className={styles.botaoSecundario}>
                  Criar conta
                </Link>
              </>
            )}
          </div>
        </div>

        <div className={styles.ilustracao}>
          <div className={styles.icone}>
            <Lightbulb size={75} strokeWidth={1.4} />
          </div>

          <span className={styles.detalhe}>Ideias</span>
          <span className={styles.detalhe2}>Talentos</span>
        </div>
      </section>

      <section className={styles.destaques}>
        <div className={styles.tituloSecao}>
          <div>
            <span>Conheça os trabalhos</span>
            <h2>Destaques da Feira</h2>
          </div>

          <Link to="/projetos" className={styles.verTodos}>
            Ver todos <ArrowRight size={17} />
          </Link>
        </div>

        {carregando ? (
          <p className={styles.mensagem}>Carregando projetos...</p>
        ) : erro ? (
          <p className={styles.mensagem}>{erro}</p>
        ) : projetos.length === 0 ? (
          <p className={styles.mensagem}>
            Ainda não existem projetos cadastrados.
          </p>
        ) : (
          <div className={styles.listaProjetos}>
            {projetos.slice(0, 3).map((projeto) => (
              <ProjectCard
                key={projeto.id}
                projeto={projeto}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
