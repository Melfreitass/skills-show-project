import { useState } from 'react';
import { Search } from 'lucide-react';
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


export default function Explorar() {
    const [busca, setBusca] = useState('');
    const [categoria, setCategoria] = useState('Todos');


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
                <p>
                    {busca || categoria !== 'Todos'
                        ? 'Os resultados aparecerão aqui quando os filtros estiverem conectados aos dados dos alunos.'
                        : 'Em breve você poderá descobrir os talentos dos outros alunos por aqui.'}
                </p>
            </div>
        </section>
    );
}