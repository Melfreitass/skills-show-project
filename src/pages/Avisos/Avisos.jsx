import { useEffect, useState } from 'react';
import { Bell, CalendarDays, Clock, MapPin } from 'lucide-react';
import api from '../../services/api';
import styles from './Avisos.module.css';

// A data do evento vem como meia-noite em UTC. Formatamos em UTC para o fuso
// do Brasil (UTC-3) não mostrar o dia anterior.
function formatarDataEvento(iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('pt-BR', {
        timeZone: 'UTC',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
}

// A data de publicação é um momento real, então usa o fuso do navegador.
function formatarPublicacao(iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

// Horas vêm como 1970-01-01T08:30:00.000Z; lemos o "HH:MM" direto do texto.
function formatarHora(iso) {
    return iso ? iso.slice(11, 16) : '';
}

export default function Avisos() {
    const [avisos, setAvisos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        let ativo = true;

        async function carregar() {
            try {
                const resposta = await api.get('/aviso');
                const dados = resposta.data.avisos ?? resposta.data;

                if (!ativo) return;

                const lista = Array.isArray(dados) ? dados : [];

                // Avisos mais recentes primeiro.
                lista.sort(
                    (a, b) => new Date(b.publicadoEm) - new Date(a.publicadoEm)
                );

                setAvisos(lista);
            } catch (err) {
                if (!ativo) return;

                // 404 aqui significa "nenhum aviso cadastrado".
                if (err.response?.status === 404) {
                    setAvisos([]);
                } else {
                    console.error('Erro ao buscar avisos:', err);
                    setErro('Não foi possível carregar os avisos.');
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
                {carregando && <p className={styles.mensagem}>Carregando avisos...</p>}

                {!carregando && erro && <p className={styles.mensagem}>{erro}</p>}

                {!carregando && !erro && avisos.length === 0 && (
                    <div className={styles.vazio}>
                        <div className={styles.icone}>
                            <Bell size={28} />
                        </div>

                        <h2>Nenhum aviso por enquanto</h2>
                        <p>
                            Quando houver novos comunicados, eles aparecerão aqui.
                        </p>
                    </div>
                )}

                {!carregando &&
                    !erro &&
                    avisos.map((aviso) => {
                        const apresentacoes = [...(aviso.apresentacoes ?? [])].sort(
                            (a, b) => (a.ordem ?? 0) - (b.ordem ?? 0)
                        );

                        return (
                            <article key={aviso.id} className={styles.aviso}>
                                <div className={styles.topo}>
                                    <div className={styles.iconeAviso}>
                                        <Bell size={22} />
                                    </div>

                                    <div>
                                        <h2>{aviso.titulo}</h2>
                                        <span className={styles.autor}>
                                            {aviso.autor} · publicado em{' '}
                                            {formatarPublicacao(aviso.publicadoEm)}
                                        </span>
                                    </div>
                                </div>

                                <p className={styles.conteudo}>{aviso.conteudo}</p>

                                <div className={styles.detalhes}>
                                    {aviso.dataEvento && (
                                        <span>
                                            <CalendarDays size={16} />
                                            {formatarDataEvento(aviso.dataEvento)}
                                        </span>
                                    )}

                                    {aviso.horaInicio && (
                                        <span>
                                            <Clock size={16} />
                                            {formatarHora(aviso.horaInicio)} às{' '}
                                            {formatarHora(aviso.horaTermino)}
                                        </span>
                                    )}
                                </div>

                                {apresentacoes.length > 0 && (
                                    <div className={styles.programacao}>
                                        <h3>Apresentações do evento</h3>

                                        <ul>
                                            {apresentacoes.map((item) => (
                                                <li key={item.id}>
                                                    <strong>{item.titulo}</strong>
                                                    <p>{item.descricao}</p>
                                                    <div className={styles.detalhes}>
                                                        <span>
                                                            <Clock size={14} />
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
                                    </div>
                                )}
                            </article>
                        );
                    })}
            </section>
        </main>
    );
}
