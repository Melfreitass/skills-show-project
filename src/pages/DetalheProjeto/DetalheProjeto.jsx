
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Users, FolderOpen } from 'lucide-react';
import styles from './DetalheProjeto.module.css';

export default function DetalheProjeto() {
    const navigate = useNavigate();
    const { id } = useParams();

    return (
        <main className={styles.pagina}>
            <button
                className={styles.voltar}
                onClick={() => navigate('/projetos')}
            >
                <ArrowLeft size={18} />
                Voltar para projetos
            </button>

            <section className={styles.conteudo}>
                <div className={styles.capa}>
                    <FolderOpen size={48} />
                </div>

                <div className={styles.informacoes}>
                    <span className={styles.categoria}>PROJETO</span>

                    <h1>Detalhes do projeto</h1>

                    <p>
                        As informações deste projeto serão carregadas aqui.
                    </p>

                    <div className={styles.colaboradores}>
                        <Users size={20} />
                        <span>Colaboradores do projeto</span>
                    </div>
                </div>
            </section>
        </main>
    );
}
