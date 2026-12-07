import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Cadastro from './pages/Cadastro/Cadastro';
import Explorar from './pages/Explorar/Explorar';
import Projetos from './pages/Projetos/Projetos';
import DetalheProjeto from './pages/DetalheProjeto/DetalheProjeto';
import MeuPerfil from './pages/MeuPerfil/MeuPerfil';
import PerfilAluno from './pages/PerfilAluno/PerfilAluno';
import Programacao from './pages/Programacao/Programacao';
import Avisos from './pages/Avisos/Avisos';
import NovoProjeto from './pages/NovoProjeto/NovoProjeto';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';

import styles from './App.module.css';

function App() {
  return (
    <BrowserRouter>
      <div className={styles.app}>
        <Header />

        <main className={styles.conteudo}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/explorar" element={<Explorar />} />
            <Route path="/projetos" element={<Projetos />} />
            <Route path="/projetos/:id" element={<DetalheProjeto />} />
            <Route path="/meu-perfil" element={<MeuPerfil />} />
            <Route path="/aluno/:id" element={<PerfilAluno />} />
            <Route path="/programacao" element={<Programacao />} />
            <Route path="/avisos" element={<Avisos />} />
            <Route path="/projetos/novo" element={<NovoProjeto />} />
            <Route path="/projetos/:id/editar" element={<NovoProjeto />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;