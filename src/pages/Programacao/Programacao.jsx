
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import styles from './Programacao.module.css';

const eventos = [
    {
        horario: '08:00',
        titulo: 'Abertura do evento',
        descricao: 'Boas-vindas aos participantes.',
        local: 'Auditório',
        categoria: 'Evento'
    },
    {
        horario: '09:00',
        titulo: 'Apresentação de projetos',
        descricao: 'Conheça os projetos desenvolvidos pelos alunos.',
        local: 'Espaço de exposições',
        categoria: 'Projetos'
    },
    {
        horario: '10:30',
        titulo: 'Mostra de talentos',
        descricao: 'Apresentações artísticas e culturais.',
        local: 'Palco principal',
        categoria: 'Talentos'
    }
];

export default function Programacao() {
    return (
        <section className={styles.pagina}>
            <div className={styles.cabecalho}>
                <span className={styles.destaque}>FIQUE POR DENTRO</span>
                <h1>Programação</h1>
                <p>
                    Confira os horários e as atividades do nosso evento.
                </p>
            </div>

            <div className={styles.info}>
                <CalendarDays size={22} />
                <div>
                    <strong>Programação do evento</strong>
                    <span>Confira as atividades disponíveis.</span>
                </div>
            </div>

            <div className={styles.lista}>
                {eventos.map((evento, index) => (
                    <article className={styles.evento} key={index}>
                        <div className={styles.horario}>
                            <Clock size={17} />
                            <strong>{evento.horario}</strong>
                        </div>

                        <div className={styles.conteudo}>
                            <span className={styles.categoria}>
                                {evento.categoria}
                            </span>

                            <h2>{evento.titulo}</h2>
                            <p>{evento.descricao}</p>

                            <div className={styles.local}>
                                <MapPin size={15} />
                                {evento.local}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
