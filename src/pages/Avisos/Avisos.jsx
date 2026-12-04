import { Bell, CalendarDays, Clock } from 'lucide-react';
import styles from './Avisos.module.css';


export default function Avisos() {
    return (
        <main className={styles.pagina}>
            <section className={styles.cabecalho}>
                <span className={styles.destaque}>FIQUE POR DENTRO</span>
                <h1>Avisos</h1>
                <p>
                    Confira os comunicados e novidades da nossa comunidade.
                </p>
            </section>


            <section className={styles.lista}>
                <div className={styles.vazio}>
                    <div className={styles.icone}>
                        <Bell size={28} />
                    </div>


                    <h2>Nenhum aviso por enquanto</h2>
                    <p>
                        Quando houver novos comunicados, eles aparecerão aqui.
                    </p>
                </div>
            </section>
        </main>
    );
}