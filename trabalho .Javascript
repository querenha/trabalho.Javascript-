// Configurações e Instalação (Baseado nas páginas 8, 9, 10)
const express = require('express');
const exphbs = require('express-handlebars');
const app = express();
const port = 3000;

// Middlewares para aceitar JSON e dados de formulários
app.use(express.json()); // Aceita corpo de requisição em formato JSON
app.use(express.urlencoded({ extended: true })); // Reconhece dados vindos de formulários

// Configuração do Handlebars (Template Engine)
// Define 'handlebars' como a engine de view e a extensão dos arquivos
// Define que não será utilizado um layout padrão
app.engine('handlebars', exphbs.engine({ defaultLayout: false }));
app.set('view engine', 'handlebars'); //

// Base de Dados (Lista de Pessoas) (Baseado na página 8)
let pessoas = [
    { id: 1, nome: "Ana Silva" }, // Nome alterado de "Pessoa 1"
    { id: 2, nome: "Bruno Costa" }, // Nome alterado de "Pessoa 2"
    { id: 3, nome: "Carla Oliveira" } // Nome alterado de "Pessoa 3"
];

// ---------------------------
// ROTAS DA APLICAÇÃO
// ---------------------------

// ROTA PÁGINA PRINCIPAL (Home) (Baseado na página 12)
app.get('/', (req, res) => {
    // Renderiza a view 'home.handlebars'
    res.render('home');
});

// ROTA LISTAR PESSOAS (GET /pessoas) (Baseado na página 15)
app.get('/pessoas', (req, res) => {
    // Renderiza 'listarPessoas.handlebars' passando a lista 'pessoas'
    res.render('listarPessoas', { pessoas });
});

// ROTA CADASTRAR PESSOA (GET /pessoas/nova) (Baseado na página 18 - GET)
app.get('/pessoas/nova', (req, res) => {
    // Renderiza a view para o formulário de cadastro
    res.render('cadastrarPessoa');
});

// ROTA CADASTRAR PESSOA (POST /pessoas) (Baseado na página 18 - POST)
app.post('/pessoas', (req, res) => {
    const nome = req.body.nome; // Obtém o nome do corpo da requisição
    const novaPessoa = {
        // Gera um novo ID baseado no tamanho atual do array
        id: pessoas.length > 0 ? pessoas[pessoas.length - 1].id + 1 : 1,
        nome: nome
    };
    pessoas.push(novaPessoa); // Adiciona a nova pessoa ao array
    // Redireciona para a listagem (ou renderiza a lista atualizada)
    res.redirect('/pessoas'); // Alterado de render para redirect para seguir o padrão CRUD
});

// ROTA DETALHAR PESSOA (GET /pessoas/:id) (Baseado na página 21)
app.get('/pessoas/:id', (req, res) => {
    const id = parseInt(req.params.id); // Obtém e converte o ID do parâmetro da rota
    const pessoa = pessoas.find(p => p.id === id); // Busca a pessoa pelo ID

    if (!pessoa) {
        // Se a pessoa não for encontrada, retorna 404
        return res.status(404).send("Pessoa não encontrada"); // Mensagem original: "Pessoa não encontrada"
    }

    // Renderiza a view de detalhes, passando o objeto pessoa
    res.render('detalharPessoa', { pessoa });
});

// ROTA EDITAR PESSOA - CARREGAR FORMULÁRIO (GET /pessoas/:id/editar) (Baseado na página 24 - GET)
app.get('/pessoas/:id/editar', (req, res) => {
    const id = parseInt(req.params.id); // Obtém o ID
    const pessoa = pessoas.find(p => p.id === id); // Busca a pessoa

    if (!pessoa) {
        return res.status(404).send("Pessoa não encontrada"); // Mensagem original: "Pessoa não encontrada"
    }

    // Renderiza o formulário de edição, preenchendo com os dados atuais
    res.render('editarPessoa', { pessoa });
});

// ROTA EDITAR PESSOA - SUBMISSÃO (POST /pessoas/:id/editar) (Baseado na página 24 - POST)
app.post('/pessoas/:id/editar', (req, res) => {
    const id = parseInt(req.params.id); // Obtém o ID
    const nome = req.body.nome; // Novo nome do corpo da requisição

    const pessoa = pessoas.find(p => p.id === id); // Busca a pessoa

    if (!pessoa) {
        return res.status(404).send("Pessoa não encontrada"); // Mensagem original: "Pessoa não encontrada"
    }

    pessoa.nome = nome; // Atualiza o nome da pessoa
    // Redireciona para a listagem (ou renderiza a lista atualizada)
    res.redirect('/pessoas');
});

// ROTA EXCLUIR PESSOA (POST /pessoas/:id/excluir) (Baseado na página 28)
// Nota: O método POST é usado para exclusão com formulário/link na view
app.post('/pessoas/:id/excluir', (req, res) => {
    const id = parseInt(req.params.id); // Obtém o ID
    const index = pessoas.findIndex(p => p.id === id); // Encontra o índice no array

    if (index === -1) {
        return res.status(404).send("Pessoa não encontrada"); // Mensagem original: "Pessoa não encontrada"
    }

    pessoas.splice(index, 1); // Remove 1 elemento a partir do índice encontrado
    res.redirect('/pessoas'); // Redireciona para a lista de pessoas
});

// SERVIDOR EM EXECUÇÃO (Baseado na página 11)
app.listen(port, () => {
    console.log(`Servidor em execução: http://localhost:${port}`);
});