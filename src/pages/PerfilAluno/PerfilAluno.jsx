
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { UserRound, Mail, GraduationCap } from 'lucide-react';
import api from '../../services/api';
import SkillTag from '../../components/SkillTag/SkillTag';
import styles from './PerfilAluno.module.css';

export default function PerfilAluno() {
    const { id } = useParams();

    const [aluno, setAluno] = useState(null);
    const [habilidades, setHabilidades] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        async function buscarAluno() {
            try {
                const resposta = await api.get(`/alunos/${id}`);
                const dados = resposta.data.aluno ?? resposta.data;

                setAluno(dados);
                setHabilidades(dados.habilidades ?? []);
            } catch (error) {
                console.error('Erro ao buscar aluno:', error);
                setErro('Não foi possível carregar o perfil deste aluno.');
            } finally {
                setCarregando(false);
            }
        }

        buscarAluno();
    }, [id]);

    if (carregando) {
        return <p className={styles.mensagem}>Carregando perfil...</p>;
    }

    if (erro || !aluno) {
        return <p className={styles.mensagem}>{erro || 'Aluno não encontrado.'}</p>;
    }

    return (
        <main className={styles.pagina}>
            <section className={styles.cabecalho}>
                <span className={styles.destaque}>CONHEÇA NOSSOS TALENTOS</span>
                <h1>Perfil do aluno</h1>
            </section>

            <section className={styles.card}>
                <div className={styles.foto}>
                    {aluno.fotoUrl ? (
                        <img src={aluno.fotoUrl} alt={`Foto de ${aluno.nome}`} />
                    ) : (
                        <UserRound size={45} />
                    )}
                </div>

                <div className={styles.informacoes}>
                    <h2>{aluno.nome}</h2>

                    <div className={styles.detalhe}>
                        <Mail size={17} />
                        <span>{aluno.email}</span>
                    </div>

                    <div className={styles.detalhe}>
                        <GraduationCap size={17} />
                        <span>{aluno.turma || 'Turma não informada'}</span>
                    </div>
                </div>
            </section>

            <section className={styles.habilidades}>
                <h2>Habilidades</h2>
                <p>Talentos compartilhados por este aluno.</p>

                {habilidades.length > 0 ? (
                    <div className={styles.lista}>
                        {habilidades.map((item, index) => (
                            <SkillTag
                                key={item.id ?? index}
                                habilidade={item.habilidade ?? item}
                            />
                        ))}
                    </div>
                ) : (
                    <p className={styles.vazio}>
                        Este aluno ainda não cadastrou habilidades.
                    </p>
                )}
            </section>
        </main>
    );
}
