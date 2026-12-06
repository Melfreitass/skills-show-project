import { useEffect, useState } from 'react';
import { UserRound, GraduationCap, Mail, Pencil, Plus } from 'lucide-react';
import api from '../../services/api';
import SkillTag from '../../components/SkillTag/SkillTag';
import styles from './MeuPerfil.module.css';


export default function MeuPerfil() {
    const [aluno, setAluno] = useState(null);
    const [habilidades, setHabilidades] = useState([]);


    useEffect(() => {
        async function carregarPerfil() {
            try {
                const alunoSalvo = JSON.parse(localStorage.getItem('aluno'));


                if (!alunoSalvo?.id) return;


                setAluno(alunoSalvo);


                const resposta = await api.get(/alunos/${alunoSalvo.id});
                const dados = resposta.data.aluno ?? resposta.data;


                setAluno(dados);
                setHabilidades(dados.habilidades ?? []);
            } catch (error) {
                console.error('Erro ao carregar perfil:', error);
            }
        }


        carregarPerfil();
    }, []);


    if (!aluno) {
        return (
            <main className={styles.pagina}>
                <p className={styles.mensagem}>
                    Faça login para visualizar seu perfil.
                </p>
            </main>
        );
    }


    return (
        <main className={styles.pagina}>
            <section className={styles.cabecalho}>
                <span className={styles.destaque}>SUA IDENTIDADE</span>
                <h1>Meu perfil</h1>
                <p>Confira suas informações e os talentos que você compartilha.</p>
            </section>


            <section className={styles.card}>
                <div className={styles.foto}>
                    {aluno.fotoUrl ? (
                        <img src={aluno.fotoUrl} alt={Foto de ${aluno.nome}} />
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
                <div className={styles.tituloHabilidades}>
                    <div>
                        <h2>Minhas habilidades</h2>
                        <p>Talentos que você cadastrou na plataforma.</p>
                    </div>


                    <button type="button">
                        <Plus size={17} />
                        Adicionar
                    </button>
                </div>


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
                        Você ainda não cadastrou habilidades.
                    </p>
                )}
            </section>
        </main>
    );
}
