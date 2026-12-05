import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    LogOut,
    Mail,
    GraduationCap,
    Sparkles,
    FolderOpen,
    CalendarClock,
    MapPin,
    Plus,
    Pencil,
    Trash2,
    Check,
    X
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

// Categorias oferecidas ao criar uma habilidade nova.
const categoriasDeHabilidade = [
    'Música',
    'Artes Cênicas',
    'Artes Visuais',
    'Tecnologia',
    'Programação',
    'Ciências',
    'Audiovisual',
    'Esportes',
    'Literatura',
    'Outros'
];

const formInicial = {
    habilidadeId: '',
    descricao: '',
    criarNova: false,
    novaNome: '',
    novaCategoria: 'Outros'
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

    // Estado do CRUD de habilidades
    const [catalogo, setCatalogo] = useState([]);
    const [mostrarForm, setMostrarForm] = useState(false);
    const [form, setForm] = useState(formInicial);
    const [editandoId, setEditandoId] = useState(null);
    const [descricaoEdicao, setDescricaoEdicao] = useState('');
    const [salvando, setSalvando] = useState(false);
    const [erroAcao, setErroAcao] = useState('');

    const carregarPerfil = useCallback(async () => {
        const salvo = obterAluno();

        // Quem não está logado vai para a tela de login.
        if (!salvo) {
            navigate('/login', { replace: true });
            return;
        }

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

            // Se não achar na lista, mostra ao menos os dados guardados no login.
            setAluno(atual ?? salvo);
            setErro('');
        } catch (err) {
            console.error('Erro ao buscar perfil:', err);
            // Mantém o que já estava na tela, se houver.
            setAluno((anterior) => anterior ?? salvo);
            setErro('Não foi possível atualizar seus dados agora.');
        } finally {
            setCarregando(false);
        }
    }, [navigate]);

    useEffect(() => {
        carregarPerfil();
    }, [carregarPerfil]);

    function handleSair() {
        sair();
        navigate('/login');
    }

    async function carregarCatalogo() {
        try {
            const resposta = await api.get('/habilidades');
            const lista = resposta.data.habilidades ?? resposta.data;
            setCatalogo(Array.isArray(lista) ? lista : []);
        } catch (err) {
            setCatalogo([]);
            if (err.response?.status !== 404) {
                console.error('Erro ao buscar habilidades:', err);
                setErroAcao('Não foi possível carregar as habilidades disponíveis.');
            }
        }
    }

    function abrirFormulario() {
        setErroAcao('');
        setForm(formInicial);
        setMostrarForm(true);
        carregarCatalogo();
    }

    function fecharFormulario() {
        setMostrarForm(false);
        setForm(formInicial);
        setErroAcao('');
    }

    function atualizarForm(campo, valor) {
        setForm((atual) => ({ ...atual, [campo]: valor }));
    }

    async function adicionarHabilidade(e) {
        e.preventDefault();
        setErroAcao('');

        const descricao = form.descricao.trim();

        if (!form.criarNova && !form.habilidadeId) {
            setErroAcao('Escolha uma habilidade da lista.');
            return;
        }
        if (form.criarNova && !form.novaNome.trim()) {
            setErroAcao('Digite o nome da nova habilidade.');
            return;
        }
        if (!descricao) {
            setErroAcao('Escreva uma descrição sobre sua experiência.');
            return;
        }

        setSalvando(true);

        try {
            let habilidadeId = Number(form.habilidadeId);

            // Habilidade nova: primeiro entra no catálogo, depois é vinculada ao aluno.
            if (form.criarNova) {
                const criada = await api.post('/habilidades', {
                    nome: form.novaNome.trim(),
                    categoria: form.novaCategoria
                });
                habilidadeId = criada.data.data.id;
            }

            await api.post(`/alunos/${aluno.id}/habilidades`, {
                habilidadeId,
                descricao
            });

            fecharFormulario();
            await carregarPerfil();
        } catch (err) {
            console.error('Erro ao adicionar habilidade:', err);
            setErroAcao(
                err.response?.data?.error || 'Não foi possível adicionar a habilidade.'
            );
        } finally {
            setSalvando(false);
        }
    }

    function iniciarEdicao(item) {
        setErroAcao('');
        setEditandoId(item.id);
        setDescricaoEdicao(item.descricao ?? '');
    }

    function cancelarEdicao() {
        setEditandoId(null);
        setDescricaoEdicao('');
        setErroAcao('');
    }

    async function salvarEdicao(item) {
        const descricao = descricaoEdicao.trim();

        if (!descricao) {
            setErroAcao('A descrição não pode ficar vazia.');
            return;
        }

        setSalvando(true);
        setErroAcao('');

        try {
            await api.put(`/alunos/${aluno.id}/habilidades/${item.id}`, { descricao });
            cancelarEdicao();
            await carregarPerfil();
        } catch (err) {
            console.error('Erro ao atualizar habilidade:', err);
            setErroAcao(
                err.response?.data?.error || 'Não foi possível atualizar a habilidade.'
            );
        } finally {
            setSalvando(false);
        }
    }

    async function removerHabilidade(item) {
        const nome = item.habilidade?.nome ?? 'esta habilidade';

        if (!window.confirm(`Remover "${nome}" do seu perfil?`)) return;

        setSalvando(true);
        setErroAcao('');

        try {
            await api.delete(`/alunos/${aluno.id}/habilidades/${item.id}`);
            await carregarPerfil();
        } catch (err) {
            console.error('Erro ao remover habilidade:', err);
            setErroAcao(
                err.response?.data?.error || 'Não foi possível remover a habilidade.'
            );
        } finally {
            setSalvando(false);
        }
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

    // No seletor, não mostra habilidades que o aluno já tem.
    const idsDoAluno = new Set(habilidades.map((item) => item.habilidadeId));
    const disponiveis = catalogo.filter((h) => !idsDoAluno.has(h.id));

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
                <div className={styles.blocoTitulo}>
                    <h2>
                        <Sparkles size={20} />
                        Minhas habilidades
                    </h2>

                    {!mostrarForm && (
                        <button className={styles.botaoAdicionar} onClick={abrirFormulario}>
                            <Plus size={16} />
                            Adicionar
                        </button>
                    )}
                </div>

                {mostrarForm && (
                    <form className={styles.formulario} onSubmit={adicionarHabilidade}>
                        {!form.criarNova && (
                            <>
                                <label htmlFor="habilidade">Habilidade</label>
                                <select
                                    id="habilidade"
                                    value={form.habilidadeId}
                                    onChange={(e) =>
                                        atualizarForm('habilidadeId', e.target.value)
                                    }
                                >
                                    <option value="">Selecione...</option>
                                    {disponiveis.map((h) => (
                                        <option key={h.id} value={h.id}>
                                            {h.nome} ({h.categoria})
                                        </option>
                                    ))}
                                </select>

                                {disponiveis.length === 0 && (
                                    <small className={styles.dica}>
                                        Nenhuma habilidade disponível na lista. Crie uma nova abaixo.
                                    </small>
                                )}
                            </>
                        )}

                        <label className={styles.checkbox}>
                            <input
                                type="checkbox"
                                checked={form.criarNova}
                                onChange={(e) => atualizarForm('criarNova', e.target.checked)}
                            />
                            Não encontrei minha habilidade, quero criar uma nova
                        </label>

                        {form.criarNova && (
                            <>
                                <label htmlFor="novaNome">Nome da nova habilidade</label>
                                <input
                                    id="novaNome"
                                    type="text"
                                    placeholder="Ex.: Fotografia"
                                    value={form.novaNome}
                                    onChange={(e) => atualizarForm('novaNome', e.target.value)}
                                />

                                <label htmlFor="novaCategoria">Categoria</label>
                                <select
                                    id="novaCategoria"
                                    value={form.novaCategoria}
                                    onChange={(e) =>
                                        atualizarForm('novaCategoria', e.target.value)
                                    }
                                >
                                    {categoriasDeHabilidade.map((categoria) => (
                                        <option key={categoria} value={categoria}>
                                            {categoria}
                                        </option>
                                    ))}
                                </select>
                            </>
                        )}

                        <label htmlFor="descricao">Sua experiência</label>
                        <textarea
                            id="descricao"
                            rows={3}
                            maxLength={300}
                            placeholder="Conte o que você sabe fazer nessa habilidade..."
                            value={form.descricao}
                            onChange={(e) => atualizarForm('descricao', e.target.value)}
                        />

                        {erroAcao && <p className={styles.erroAcao}>{erroAcao}</p>}

                        <div className={styles.acoesForm}>
                            <button type="submit" className={styles.primario} disabled={salvando}>
                                {salvando ? 'Salvando...' : 'Salvar habilidade'}
                            </button>
                            <button
                                type="button"
                                className={styles.secundario}
                                onClick={fecharFormulario}
                                disabled={salvando}
                            >
                                Cancelar
                            </button>
                        </div>
                    </form>
                )}

                {!mostrarForm && erroAcao && <p className={styles.erroAcao}>{erroAcao}</p>}

                {habilidades.length === 0 ? (
                    <p className={styles.vazio}>
                        Você ainda não tem habilidades cadastradas.
                    </p>
                ) : (
                    <ul className={styles.lista}>
                        {habilidades.map((item) => {
                            const editando = editandoId === item.id;

                            return (
                                <li key={item.id} className={styles.item}>
                                    <div className={styles.itemTopo}>
                                        <span className={styles.tag}>
                                            {item.habilidade?.nome}
                                        </span>

                                        {!editando && (
                                            <div className={styles.itemAcoes}>
                                                <button
                                                    type="button"
                                                    title="Editar"
                                                    aria-label="Editar habilidade"
                                                    onClick={() => iniciarEdicao(item)}
                                                    disabled={salvando}
                                                >
                                                    <Pencil size={15} />
                                                </button>
                                                <button
                                                    type="button"
                                                    title="Remover"
                                                    aria-label="Remover habilidade"
                                                    className={styles.perigo}
                                                    onClick={() => removerHabilidade(item)}
                                                    disabled={salvando}
                                                >
                                                    <Trash2 size={15} />
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    <small>{item.habilidade?.categoria}</small>

                                    {editando ? (
                                        <>
                                            <textarea
                                                className={styles.textareaEdicao}
                                                rows={3}
                                                maxLength={300}
                                                value={descricaoEdicao}
                                                onChange={(e) =>
                                                    setDescricaoEdicao(e.target.value)
                                                }
                                            />

                                            {erroAcao && (
                                                <p className={styles.erroAcao}>{erroAcao}</p>
                                            )}

                                            <div className={styles.acoesForm}>
                                                <button
                                                    type="button"
                                                    className={styles.primario}
                                                    onClick={() => salvarEdicao(item)}
                                                    disabled={salvando}
                                                >
                                                    <Check size={15} />
                                                    Salvar
                                                </button>
                                                <button
                                                    type="button"
                                                    className={styles.secundario}
                                                    onClick={cancelarEdicao}
                                                    disabled={salvando}
                                                >
                                                    <X size={15} />
                                                    Cancelar
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <p>{item.descricao}</p>
                                    )}
                                </li>
                            );
                        })}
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
