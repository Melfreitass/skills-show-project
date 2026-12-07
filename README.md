# Skills-Show

## Sobre o projeto

O **Skills-Show** é uma plataforma desenvolvida para uma feira de talentos estudantil. O objetivo é conectar alunos, divulgar habilidades e apresentar projetos, incentivando a criatividade, o compartilhamento de conhecimentos e a participação da comunidade escolar.

A aplicação permite que os estudantes explorem talentos, conheçam projetos desenvolvidos por outros alunos e acompanhem a programação e os avisos do evento.

## Objetivo

Criar um ambiente digital para valorizar as habilidades dos estudantes, facilitar a divulgação de projetos e promover a interação entre os participantes da feira de talentos.

## Funcionalidades

- Página inicial com apresentação da plataforma.
- Cadastro de novos alunos.
- Login e autenticação de usuários.
- Exploração de habilidades e talentos.
- Visualização de projetos cadastrados.
- Página com detalhes de cada projeto.
- Perfil do aluno conectado.
- Visualização de perfis de outros alunos.
- Programação das atividades do evento.
- Página de avisos.
- Navegação entre páginas sem recarregar o navegador.

## Tecnologias utilizadas

### Front-end

- React
- JavaScript
- Vite
- React Router DOM
- Axios
- Lucide React
- CSS Modules

### Ferramentas

- Visual Studio Code
- Node.js
- npm
- Git
- GitHub

## Pré-requisitos

Para executar o projeto, é necessário ter instalado:

- Node.js
- npm
- Visual Studio Code

## Como instalar e executar

### 1. Clonar o repositório

Caso o projeto esteja disponível no GitHub, utilize:

```bash
git clone URL_DO_REPOSITORIO
```

Depois, entre na pasta do projeto:

```bash
cd skills-show-project
```

### 2. Instalar as dependências

No terminal do VS Code, execute:

```bash
npm install
```

Esse comando instala as bibliotecas necessárias para o funcionamento da aplicação.

### 3. Configurar as variáveis de ambiente

Na raiz do projeto, crie um arquivo chamado `.env`.

Adicione as configurações da API:

```env
VITE_API_URL=URL_DA_API
VITE_API_KEY=SUA_CHAVE_DA_API
```

Substitua os valores pelos dados corretos fornecidos para a API utilizada pelo projeto.

Não compartilhe chaves de acesso e não publique o arquivo `.env` no GitHub.

### 4. Iniciar o projeto

Execute no terminal:

```bash
npm run dev
```

O Vite iniciará o servidor de desenvolvimento e mostrará um endereço local.

Abra esse endereço no navegador para visualizar o Skills-Show.

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria a versão de produção |
| `npm run preview` | Exibe uma prévia da versão de produção |
| `npm run lint` | Analisa o código e verifica possíveis problemas |

## Rotas da aplicação

| Rota | Descrição |
|---|---|
| `/` | Página inicial |
| `/login` | Tela de login |
| `/cadastro` | Cadastro de alunos |
| `/explorar` | Exploração de habilidades e talentos |
| `/projetos` | Lista de projetos |
| `/projetos/:id` | Detalhes de um projeto |
| `/meu-perfil` | Perfil do aluno conectado |
| `/aluno/:id` | Perfil de outro aluno |
| `/programacao` | Programação do evento |
| `/avisos` | Avisos da feira |

## Estrutura do projeto

```text
skills-show-project/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Footer/
│   │   ├── Header/
│   │   ├── ProjectCard/
│   │   └── SkillTag/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Cadastro/
│   │   ├── Explorar/
│   │   ├── Projetos/
│   │   ├── DetalheProjeto/
│   │   ├── MeuPerfil/
│   │   ├── PerfilAluno/
│   │   ├── Programacao/
│   │   └── Avisos/
│   │
│   ├── services/
│   │   ├── api.js
│   │   └── auth.js
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   ├── App.jsx
│   ├── App.module.css
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Integração com a API

O projeto utiliza o Axios para realizar requisições HTTP e obter informações da API.

A configuração da conexão está localizada no arquivo:

```text
src/services/api.js
```

A aplicação utiliza variáveis de ambiente para definir o endereço da API e a chave de acesso.

Entre os recursos utilizados estão:

- Cadastro e autenticação de alunos.
- Consulta de habilidades.
- Consulta de projetos.
- Consulta de avisos.

## Navegação

A navegação entre as páginas é realizada com o React Router DOM.

As rotas são configuradas no arquivo:

```text
src/App.jsx
```

Essa biblioteca permite navegar entre as páginas da aplicação sem precisar recarregar todo o navegador.

## Design e interface

O projeto utiliza CSS Modules para organizar os estilos de cada componente e página.

A interface possui uma identidade visual com tons de roxo, branco e cores suaves, buscando oferecer uma experiência organizada, agradável e adaptável a diferentes tamanhos de tela.

## Considerações finais

O Skills-Show foi desenvolvido com o propósito de valorizar os talentos dos estudantes e incentivar a divulgação de projetos escolares.

Por meio da tecnologia, a plataforma busca facilitar o acesso às informações da feira, promover a troca de experiências e aproximar os alunos da comunidade escolar.
