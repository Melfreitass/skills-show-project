import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, GraduationCap } from 'lucide-react';
import api from '../../services/api';
import { avisarMudancaDeSessao } from '../../services/auth';
import styles from './Cadastro.module.css';

export default function Cadastro() {
    const navigate = useNavigate();

    const [formulario, setFormulario] = useState({
        nome: '',
        email: '',
        senha: '',
        turma: ''
    });

    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    function atualizarCampo(e) {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        });
    }

    async function cadastrar(e) {
        e.preventDefault();
        setErro('');
        setCarregando(true);

        // Limpa espaços e padroniza o e-mail (o backend também salva em minúsculas).
        const dados = {
            nome: formulario.nome.trim(),
            email: formulario.email.trim().toLowerCase(),
            senha: formulario.senha,
            turma: formulario.turma.trim()
        };

        // 1) Cria o aluno no banco.
        try {
            await api.post('/alunos', dados);
        } catch (error) {
            console.error('Erro ao cadastrar:', error);
            setErro(
                error.response?.data?.error ||
                'Não foi possível realizar o cadastro.'
            );
            setCarregando(false);
            return;
        }

        // 2) Entra automaticamente com a conta recém-criada.
        try {
            const resposta = await api.post('/alunos/login', {
                email: dados.email,
                senha: dados.senha
            });

            const aluno = resposta.data.data ?? resposta.data.aluno ?? resposta.data;
            const { senha: _senha, ...alunoSemSenha } = aluno;

            localStorage.setItem('aluno', JSON.stringify(alunoSemSenha));
            avisarMudancaDeSessao();

            navigate('/meu-perfil');
        } catch (error) {
            console.error('Conta criada, mas o login automático falhou:', error);
            setErro(
                'Sua conta foi criada, mas não foi possível entrar automaticamente. ' +
                'Tente fazer login na página Entrar.'
            );
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main className={styles.pagina}>
            <section className={styles.card}>
                <div className={styles.logo}>S</div>

                <span className={styles.destaque}>FAÇA PARTE DA COMUNIDADE</span>
                <h1>Criar conta</h1>
                <p className={styles.subtitulo}>
                    Cadastre-se para compartilhar seus talentos e conhecer novos projetos.
                </p>

                <form onSubmit={cadastrar}>
                    <label htmlFor="nome">Nome completo</label>
                    <div className={styles.campo}>
                        <User size={19} />
                        <input
                            id="nome"
                            name="nome"
                            placeholder="Digite seu nome"
                            value={formulario.nome}
                            onChange={atualizarCampo}
                            required
                        />
                    </div>

                    <label htmlFor="email">E-mail</label>
                    <div className={styles.campo}>
                        <Mail size={19} />
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="seuemail@exemplo.com"
                            value={formulario.email}
                            onChange={atualizarCampo}
                            required
                        />
                    </div>

                    <label htmlFor="turma">Turma</label>
                    <div className={styles.campo}>
                        <GraduationCap size={19} />
                        <input
                            id="turma"
                            name="turma"
                            placeholder="Ex.: 3º DS"
                            value={formulario.turma}
                            onChange={atualizarCampo}
                            required
                        />
                    </div>

                    <label htmlFor="senha">Senha</label>
                    <div className={styles.campo}>
                        <Lock size={19} />
                        <input
                            id="senha"
                            name="senha"
                            type="password"
                            placeholder="Crie uma senha"
                            value={formulario.senha}
                            onChange={atualizarCampo}
                            required
                        />
                    </div>

                    {erro && <p className={styles.erro}>{erro}</p>}

                    <button type="submit" disabled={carregando}>
                        {carregando ? 'Cadastrando...' : 'Criar conta'}
                    </button>
                </form>

                <p className={styles.login}>
                    Já tem uma conta? <Link to="/login">Entrar</Link>
                </p>
            </section>
        </main>
    );
}
