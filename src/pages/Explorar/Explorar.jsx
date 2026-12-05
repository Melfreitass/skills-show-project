import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import api from '../../services/api';
import styles from './Explorar.module.css';

const categorias = [
    'Todos',
    'Música',
    'Teatro e dança',
    'Artes visuais',
    'Tecnologia e robótica',
    'Ciências',
    'Esportes',
    'Literatura e oratória',
    'Outros'
];

// A API usa categorias próprias; aqui elas são ligadas aos filtros da página.
const mapaCategorias = {
    'Música': 'Música',
    'Artes Cênicas': 'Teatro e dança',
    'Artes Visuais': 'Artes visuais',
    'Tecnologia': 'Tecnologia e robótica',
    'Programação': 'Tecnologia e robótica',
    'Ciências': 'Ciências',
    'Esportes': 'Esportes',
    'Literatura': 'Literatura e oratória',
    'Oratória': 'Literatura e oratória'
};

function categoriaDoFiltro(categoriaApi) {
    return mapaCategorias[categoriaApi] || 'Outros';
}

// Remove acentos e deixa minúsculo para a busca ignorar diferenças de escrita.
function normalizar(texto = '') {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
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

export default function Explorar() {
    const [busca, setBusca] = useState('');
    const [categoria, setCategoria] = useState('Todos');
    const [habilidades, setHabilidades] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        let ativo = true;

        async function carregar() {
            try {
                const { data } = await api.get('/habilidades');
                if (ativo) setHabilidades(data);
            } catch (err) {
                console.error(err);
                if (ativo) {
                    setErro(
                        'Não foi possível carregar os talentos. Verifique sua conexão e tente novamente.'
                    );
                }
            } finally {
                if (ativo) setCarregando(false);
            }
        }

        carregar();
        return () => {
            ativo = false;
        };
    }, []);

    // Junta os registros por aluno: um aluno com várias habilidades vira um só card.
    const talentos = useMemo(() => {
        const porAluno = new Map();

        habilidades.forEach((habilidade) => {
            (habilidade.alunos || []).forEach((vinculo) => {
                const aluno = vinculo.aluno;
                if (!aluno) return;

                if (!porAluno.has(aluno.id)) {
                    porAluno.set(aluno.id, { ...aluno, habilidades: [] });
                }

                porAluno.get(aluno.id).habilidades.push({
                    id: vinculo.id,
                    nome: habilidade.nome,
                    categoria: categoriaDoFiltro(habilidade.categoria),
                    descricao: vinculo.descricao
                });
            });
        });

        return Array.from(porAluno.values());
    }, [habilidades]);

    const filtrados = useMemo(() => {
        const termo = normalizar(busca.trim());

        return talentos
            .map((aluno) => {
                // Só mantém as habilidades que combinam com a categoria escolhida.
                const habilidadesDaCategoria =
                    categoria === 'Todos'
                        ? aluno.habilidades
                        : aluno.habilidades.filter((h) => h.categoria === categoria);

                if (habilidadesDaCategoria.length === 0) return null;
                if (!termo) return { ...aluno, habilidades: habilidadesDaCategoria };

                const nomeCombina = normalizar(aluno.nome).includes(termo);
                const habilidadesCombinam = habilidadesDaCategoria.filter(
                    (h) =>
                        normalizar(h.nome).includes(termo) ||
                        normalizar(h.descricao).includes(termo)
                );

                if (nomeCombina) return { ...aluno, habilidades: habilidadesDaCategoria };
                if (habilidadesCombinam.length > 0) {
                    return { ...aluno, habilidades: habilidadesCombinam };
                }
                return null;
            })
            .filter(Boolean);
    }, [talentos, busca, categoria]);

    function renderResultado() {
        if (carregando) {
            return <p>Carregando talentos...</p>;
        }

        if (erro) {
            return <p className={styles.erro}>{erro}</p>;
        }

        if (talentos.length === 0) {
            return <p>Ainda não há talentos cadastrados. Volte em breve!</p>;
        }

        if (filtrados.length === 0) {
            return (
                <p>
                    Nenhum talento encontrado. Tente outro nome, outra habilidade
                    ou outra categoria.
                </p>
            );
        }

        return (
            <>
                <p className={styles.contador}>
                    {filtrados.length}{' '}
                    {filtrados.length === 1 ? 'aluno encontrado' : 'alunos encontrados'}
                </p>

                <div className={styles.grade}>
                    {filtrados.map((aluno) => (
                        <article key={aluno.id} className={styles.card}>
                            <div className={styles.perfil}>
                                {aluno.fotoUrl ? (
                                    <img
                                        className={styles.foto}
                                        src={aluno.fotoUrl}
                                        alt={`Foto de ${aluno.nome}`}
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className={styles.fotoPadrao}>
                                        {iniciais(aluno.nome)}
                                    </div>
                                )}

                                <div>
                                    <h3>{aluno.nome}</h3>
                                    <span className={styles.turma}>{aluno.turma}</span>
                                </div>
                            </div>

                            <ul className={styles.habilidades}>
                                {aluno.habilidades.map((h) => (
                                    <li key={h.id}>
                                        <span className={styles.tag}>{h.nome}</span>
                                        <p>{h.descricao}</p>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </>
        );
    }

    return (
        <section className={styles.pagina}>
            <div className={styles.cabecalho}>
                <span className={styles.destaque}>DESCUBRA NOVOS TALENTOS</span>
                <h1>Explore talentos</h1>
                <p>
                    Encontre alunos com habilidades e interesses parecidos
                    com os seus.
                </p>
            </div>

            <div className={styles.busca}>
                <Search size={20} />
                <input
                    type="text"
                    placeholder="Buscar por nome ou habilidade..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />
            </div>

            <div className={styles.filtros}>
                <h3>Categorias</h3>

                <div className={styles.listaFiltros}>
                    {categorias.map((item) => (
                        <button
                            key={item}
                            className={categoria === item ? styles.ativo : ''}
                            onClick={() => setCategoria(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.resultado}>
                <h2>Talentos da comunidade</h2>
                {renderResultado()}
            </div>
        </section>
    );
}
