
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';

import api from '../../services/api';
import { obterAluno } from '../../services/auth';

import styles from './NovoProjeto.module.css';

const categorias = [
  { value: 'MUSICA', label: 'Música' },
  { value: 'TEATRO_DANCA', label: 'Teatro e dança' },
  { value: 'ARTES_VISUAIS', label: 'Artes visuais' },
  { value: 'TECNOLOGIA_ROBOTICA', label: 'Tecnologia e robótica' },
  { value: 'CIENCIAS', label: 'Ciências' },
  { value: 'ESPORTES', label: 'Esportes' },
  { value: 'LITERATURA_ORATORIA', label: 'Literatura e oratória' },
  { value: 'OUTROS', label: 'Outros' }
];

function NovoProjeto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('');
  const [capaUrl, setCapaUrl] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState('');

  const editando = Boolean(id);

  useEffect(() => {
    if (!obterAluno()) {
      navigate('/login');
      return;
    }

    if (editando) {
      async function buscarProjeto() {
        try {
          const resposta = await api.get(`/projetos/${id}`);
          const projeto = resposta.data.data ?? resposta.data.projeto ?? resposta.data;

          setTitulo(projeto.titulo ?? '');
          setDescricao(projeto.descricao ?? '');
          setCategoria(projeto.categoria ?? '');
          setCapaUrl(projeto.capaUrl ?? '');
        } catch (error) {
          console.error('Erro ao buscar projeto:', error);
          setMensagem('Não foi possível carregar o projeto.');
        }
      }

      buscarProjeto();
    }
  }, [id, editando, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem('');

    if (!titulo.trim() || !descricao.trim() || !categoria) {
      setMensagem('Preencha todos os campos obrigatórios.');
      return;
    }

    try {
      setCarregando(true);

      const dados = {
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        categoria,
        capaUrl: capaUrl.trim() || null
      };

      if (editando) {
        await api.put(`/projetos/${id}`, dados);
      } else {
        await api.post('/projetos', dados);
      }

      navigate('/projetos');
    } catch (error) {
      console.error('Erro ao salvar projeto:', error);
      setMensagem(
        error.response?.data?.error || 'Não foi possível salvar o projeto.'
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className={styles.container}>
      <button
        type="button"
        className={styles.voltar}
        onClick={() => navigate('/projetos')}
      >
        <ArrowLeft size={18} />
        Voltar para projetos
      </button>

      <section className={styles.formularioContainer}>
        <div className={styles.cabecalho}>
          <span>FEIRA DE TALENTOS</span>
          <h1>{editando ? 'Editar projeto' : 'Adicionar projeto'}</h1>
          <p>
            {editando
              ? 'Atualize as informações do seu projeto.'
              : 'Compartilhe uma ideia ou talento com todos!'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.formulario}>
          <div className={styles.campo}>
            <label htmlFor="titulo">Título do projeto *</label>
            <input
              id="titulo"
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Digite o título do projeto"
              required
            />
          </div>

          <div className={styles.campo}>
            <label htmlFor="descricao">Descrição *</label>
            <textarea
              id="descricao"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Conte um pouco sobre o projeto..."
              rows={5}
              required
            />
          </div>

          <div className={styles.campo}>
            <label htmlFor="categoria">Categoria *</label>
            <select
              id="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              required
            >
              <option value="">Selecione uma categoria</option>
              {categorias.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.campo}>
            <label htmlFor="capaUrl">URL da imagem de capa</label>
            <input
              id="capaUrl"
              type="url"
              value={capaUrl}
              onChange={(e) => setCapaUrl(e.target.value)}
              placeholder="https://exemplo.com/imagem.jpg"
            />
          </div>

          {mensagem && (
            <p className={styles.erro}>{mensagem}</p>
          )}

          <button
            type="submit"
            className={styles.botaoSalvar}
            disabled={carregando}
          >
            <Save size={18} />
            {carregando
              ? 'Salvando...'
              : editando
                ? 'Salvar alterações'
                : 'Cadastrar projeto'}
          </button>
        </form>
      </section>
    </main>
  );
}

export default NovoProjeto;
