import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import api from '../../services/api';
import { avisarMudancaDeSessao } from '../../services/auth';
import styles from './Login.module.css';

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function fazerLogin(e) {
        e.preventDefault();
        setErro('');
        setCarregando(true);

        try {
            // A senha nunca chega ao front: quem confere é o backend.
            const resposta = await api.post('/alunos/login', {
                email: email.trim(),
                senha
            });

            // O backend responde { message, data: aluno }.
            const aluno = resposta.data.data ?? resposta.data.aluno ?? resposta.data;

            // Por garantia, não guardamos senha no navegador.
            const { senha: _senha, ...alunoSemSenha } = aluno;

            localStorage.setItem('aluno', JSON.stringify(alunoSemSenha));
            avisarMudancaDeSessao();

            navigate('/');
        } catch (error) {
            console.error('Erro ao fazer login:', error);

            if (error.response?.status === 404) {
                setErro('A rota de login ainda não existe no servidor.');
            } else {
                setErro(
                    error.response?.data?.error ||
                    'E-mail ou senha incorretos.'
                );
            }
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main className={styles.pagina}>
            <section className={styles.card}>
                <div className={styles.logo}>S</div>

                <span className={styles.destaque}>BEM-VINDO DE VOLTA</span>
                <h1>Entrar</h1>
                <p className={styles.subtitulo}>
                    Acesse sua conta e continue compartilhando talentos.
                </p>

                <form onSubmit={fazerLogin}>
                    <label htmlFor="email">E-mail</label>
                    <div className={styles.campo}>
                        <Mail size={19} />
                        <input
                            id="email"
                            type="email"
                            placeholder="seuemail@exemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <label htmlFor="senha">Senha</label>
                    <div className={styles.campo}>
                        <Lock size={19} />
                        <input
                            id="senha"
                            type="password"
                            placeholder="Digite sua senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                    </div>

                    {erro && <p className={styles.erro}>{erro}</p>}

                    <button type="submit" disabled={carregando}>
                        {carregando ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>

                <p className={styles.cadastro}>
                    Ainda não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
                </p>
            </section>
        </main>
    );
}
