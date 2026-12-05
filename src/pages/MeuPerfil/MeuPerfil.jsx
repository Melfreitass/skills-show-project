import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    LogOut,
    Mail,
    GraduationCap,
    Sparkles,
    FolderOpen,
    CalendarClock,
    MapPin
} from 'lucide-react';
import api from '../../services/api';
import { obterAluno, sair } from '../../services/auth.js';
import styles from './MeuPerfil.module.css';

const nomesCategorias = {
    MUSICA: 'Música',
    TEATRO_DANCA: 'Teatro e dança',
    ARTES_VISUAIS: 'Artes visuais',
    TECNOLOGIA_ROBOTICA: 'Tecnologia e robótica',
    CIENCIAS: 'Ciências',
    ESPORTES: 'Esportes',
    LITERATURA_ORATORIA: 'Literatura e oratória',
    OUTROS: 'Outros'
};

function nomeDaCategoria(codigo) {
    return nomesCategorias[codigo] || 'Outros';
}

// A API manda só a hora (em UTC, na data 1970-01-01); lemos o "HH:MM" do texto.
function formatarHora(iso) {
    return iso ? iso.slice(11, 16) : '';
}

function iniciais(nome = '') {
    return nome
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((parte) => parte[0])
        .join('')
        .toUpperCase();
}

export default function MeuPerfil() {
    const navigate = useNavigate();

    const [aluno, setAluno] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        const salvo = obterAluno();

        // Quem não está logado vai para a tela de login.
        if (!salvo) {
            navigate('/login', { replace: true });
            return;
        }

        let ativo = true;

        async function carregar() {
            try {
                const resposta = await api.get('/alunos');
                const lista = resposta.data.alunos ?? resposta.data;

                const atual = Array.isArray(lista)
                    ? lista.find(
                          (a) =>
                              (salvo.id !== undefined && String(a.id) === String(salvo.id)) ||
                              (salvo.email && a.email === salvo.email)
                      )
                    : null;

                if (!ativo) return;

                // Se não achar na lista, mostra ao menos os dados guardados no login.
                setAluno(atual ?? salvo);
            } catch (err) {
                console.error('Erro ao buscar perfil:', err);
                if (ativo) {
                    setAluno(salvo);
                    setErro('Não foi possível atualizar seus dados agora.');
                }
            } finally {
                if (ativo) setCarregando(false);
            }
        }

        carregar();
        return () => {
            ativo = false;
        };
    }, [navigate]);

    function handleSair() {
        sair();
        navigate('/login');
    }

    if (carregando) {
        return (
            <main className={styles.pagina}>
                <p className={styles.mensagem}>Carregando perfil...</p>
            </main>
        );
    }

    if (!aluno) return null;

    const habilidades = aluno.habilidades ?? [];
    const participacoes = aluno.participacoes ?? [];
    const apresentacoes = aluno.apresentacoes ?? [];

    return (
        <main className={styles.pagina}>
            <section className={styles.cabecalho}>
                {aluno.fotoUrl ? (
                    <img
                        className={styles.foto}
                        src={aluno.fotoUrl}
                        alt={`Foto de ${aluno.nome}`}
                    />
                ) : (
                    <div className={styles.fotoPadrao}>{iniciais(aluno.nome)}</div>
                )}

                <div className={styles.dados}>
                    <span className={styles.destaque}>MEU PERFIL</span>
                    <h1>{aluno.nome}</h1>

                    <div className={styles.info}>
                        <span>
                            <Mail size={16} />
                            {aluno.email}
                        </span>
                        <span>
                            <GraduationCap size={16} />
                            {aluno.turma}
                        </span>
                    </div>
                </div>

                <button className={styles.sair} onClick={handleSair}>
                    <LogOut size={18} />
                    Sair da conta
                </button>
            </section>

            {erro && <p className={styles.aviso}>{erro}</p>}

            <section className={styles.bloco}>
                <h2>
                    <Sparkles size={20} />
                    Minhas habilidades
                </h2>

                {habilidades.length === 0 ? (
                    <p className={styles.vazio}>
                        Você ainda não tem habilidades cadastradas.
                    </p>
                ) : (
                    <ul className={styles.lista}>
                        {habilidades.map((item) => (
                            <li key={item.id} className={styles.item}>
                                <span className={styles.tag}>
                                    {item.habilidade?.nome}
                                </span>
                                <small>{item.habilidade?.categoria}</small>
                                <p>{item.descricao}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <section className={styles.bloco}>
                <h2>
                    <FolderOpen size={20} />
                    Meus projetos
                </h2>

                {participacoes.length === 0 ? (
                    <p className={styles.vazio}>
                        Você ainda não participa de nenhum projeto.
                    </p>
                ) : (
                    <ul className={styles.lista}>
                        {participacoes.map((item) => (
                            <li key={item.id} className={styles.item}>
                                <Link
                                    className={styles.link}
                                    to={`/projetos/${item.projeto?.id}`}
                                >
                                    {item.projeto?.titulo}
                                </Link>
                                <small>
                                    {nomeDaCategoria(item.projeto?.categoria)}
                                </small>
                                <p>Função: {item.funcao}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {apresentacoes.length > 0 && (
                <section className={styles.bloco}>
                    <h2>
                        <CalendarClock size={20} />
                        Minhas apresentações
                    </h2>

                    <ul className={styles.lista}>
                        {apresentacoes.map((item) => (
                            <li key={item.id} className={styles.item}>
                                <strong>{item.titulo}</strong>
                                <p>{item.descricao}</p>
                                <div className={styles.detalhes}>
                                    <span>
                                        <CalendarClock size={14} />
                                        {formatarHora(item.horaInicio)} às{' '}
                                        {formatarHora(item.horaTermino)}
                                    </span>
                                    <span>
                                        <MapPin size={14} />
                                        {item.local}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </main>
    );
}
