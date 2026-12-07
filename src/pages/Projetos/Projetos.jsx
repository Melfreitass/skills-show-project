
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

import api from '../../services/api';
import { obterAluno } from '../../services/auth';
import ProjectCard from '../../components/ProjectCard/ProjectCard';

import styles from './Projetos.module.css';

export default function Projetos() {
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
        <section className={styles.pagina}>
            <div className={styles.cabecalho}>
                <div>
                    <span className={styles.destaque}>
                        CONHEÇA A COMUNIDADE
                    </span>

                    <h1>Projetos</h1>

                    <p>
                        Conheça as ideias, criações e trabalhos desenvolvidos
                        pelos alunos.
                    </p>
                </div>

                {aluno && (
                    <Link
                        to="/projetos/novo"
                        className={styles.botaoAdicionar}
                    >
                        <Plus size={19} />
                        Adicionar projeto
                    </Link>
                )}
            </div>

            {carregando ? (
                <p className={styles.mensagem}>
                    Carregando projetos...
                </p>
            ) : erro ? (
                <p className={styles.mensagem}>{erro}</p>
            ) : projetos.length === 0 ? (
                <p className={styles.mensagem}>
                    Ainda não existem projetos cadastrados.
                </p>
            ) : (
                <div className={styles.lista}>
                    {projetos.map((projeto) => (
                        <ProjectCard
                            key={projeto.id}
                            projeto={projeto}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
