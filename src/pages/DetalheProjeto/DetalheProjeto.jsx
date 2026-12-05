import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Users, FolderOpen, CalendarClock, MapPin } from 'lucide-react';
import api from '../../services/api';
import styles from './DetalheProjeto.module.css';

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

// A API manda só a hora (em UTC, na data 1970-01-01). Lemos o "HH:MM" direto
// do texto para o fuso do navegador não alterar o horário.
function formatarHora(iso) {
    return iso ? iso.slice(11, 16) : '';
}

// Procura o projeto dentro da resposta, aceitando formatos comuns:
// o próprio objeto, { projeto }, { data }, { dados } ou uma lista de projetos.
// Só devolve algo se o objeto tiver "titulo"; caso contrário devolve null.
function extrairProjeto(data, id) {
    const candidatos = [data, data?.projeto, data?.projetos, data?.data, data?.dados];

    for (const item of candidatos) {
        if (Array.isArray(item)) {
            const achado = item.find((p) => String(p?.id) === String(id));
            if (achado?.titulo) return achado;
        } else if (item?.titulo) {
            return item;
        }
    }

    return null;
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

export default function DetalheProjeto() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [projeto, setProjeto] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        let ativo = true;

        async function carregar() {
            setCarregando(true);
            setErro('');

            try {
                // Usa a lista de projetos (mesmo formato da página Projetos)
                // e procura o projeto pelo id da URL.
                const resposta = await api.get('/projetos');
                const dados = extrairProjeto(resposta.data, id);

                if (!ativo) return;

                if (!dados) {
                    setErro('Projeto não encontrado.');
                } else {
                    setProjeto(dados);
                }
            } catch (err) {
                console.error('Erro ao buscar projeto:', err);
                if (ativo) setErro('Não foi possível carregar o projeto.');
            } finally {
                if (ativo) setCarregando(false);
            }
        }

        carregar();
        return () => {
            ativo = false;
        };
    }, [id]);

    const colaboradores = projeto?.colaboradores ?? [];
    const apresentacoes = projeto?.apresentacoes ?? [];

    return (
        <main className={styles.pagina}>
            <button
                className={styles.voltar}
                onClick={() => navigate('/projetos')}
            >
                <ArrowLeft size={18} />
                Voltar para projetos
            </button>

            {carregando && <p className={styles.mensagem}>Carregando projeto...</p>}

            {!carregando && erro && <p className={styles.mensagem}>{erro}</p>}

            {!carregando && !erro && projeto && (
                <section className={styles.conteudo}>
                    <div className={styles.capa}>
                        {projeto.capaUrl ? (
                            <img
                                className={styles.capaImagem}
                                src={projeto.capaUrl}
                                alt={`Capa do projeto ${projeto.titulo}`}
                            />
                        ) : (
                            <FolderOpen size={48} />
                        )}
                    </div>

                    <div className={styles.informacoes}>
                        <span className={styles.categoria}>
                            {nomeDaCategoria(projeto.categoria).toUpperCase()}
                        </span>

                        <h1>{projeto.titulo}</h1>

                        <p>{projeto.descricao}</p>

                        <div className={styles.colaboradores}>
                            <Users size={20} />
                            <span>Colaboradores do projeto</span>
                        </div>

                        {colaboradores.length === 0 ? (
                            <p className={styles.vazio}>
                                Nenhum colaborador cadastrado neste projeto.
                            </p>
                        ) : (
                            <ul className={styles.listaColaboradores}>
                                {colaboradores.map((colaborador) => (
                                    <li key={colaborador.id} className={styles.colaborador}>
                                        {colaborador.aluno?.fotoUrl ? (
                                            <img
                                                className={styles.foto}
                                                src={colaborador.aluno.fotoUrl}
                                                alt={`Foto de ${colaborador.aluno.nome}`}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className={styles.fotoPadrao}>
                                                {iniciais(colaborador.aluno?.nome)}
                                            </div>
                                        )}

                                        <div>
                                            <strong>{colaborador.aluno?.nome}</strong>
                                            <span>{colaborador.funcao}</span>
                                            <small>{colaborador.aluno?.turma}</small>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {apresentacoes.length > 0 && (
                            <>
                                <div className={styles.colaboradores}>
                                    <CalendarClock size={20} />
                                    <span>Apresentações</span>
                                </div>

                                <ul className={styles.listaApresentacoes}>
                                    {apresentacoes.map((apresentacao) => (
                                        <li key={apresentacao.id} className={styles.apresentacao}>
                                            <strong>{apresentacao.titulo}</strong>
                                            <p>{apresentacao.descricao}</p>
                                            <div className={styles.detalhesApresentacao}>
                                                <span>
                                                    <CalendarClock size={14} />
                                                    {formatarHora(apresentacao.horaInicio)} às{' '}
                                                    {formatarHora(apresentacao.horaTermino)}
                                                </span>
                                                <span>
                                                    <MapPin size={14} />
                                                    {apresentacao.local}
                                                </span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>
                </section>
            )}
        </main>
    );
}
