const express = require ("express");
const app = express();
app.use(express.json());

let livros = [
    {id: 1,  titulo: "Dom Casmurro" , autor: "Machado dew Assis" , ano: 1899},
    {id: 2,  titulo: "Iracema" , autor: "Jose de Alencar" , ano: 1865},
    {id: 3,  titulo: "O cortiço" , autor: "Aluisio de Azevedo" , ano: 1890},
    {id: 4,  titulo: "Arte da Guerra" , autor: "Sun Tzu" , ano: 900},
];
let proximoId = 5;

app.get("/livros", (req, res) => {
    res.status(200).json(livros);
});

app.get("/livros/:id", (req, res) =>{
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i = 0; 1 < livros.length; i++) {
        if (livros[i].id === id) {
            posicao = i;
            break;
        }
    }
    if (posicao !== -1){
        res.status(200).json(livros[posicao]);
    }else {
        res.status(404).json({ mensagem: "livro nâo encontrado"});

    }
});

app.post("/livros", (req, res) => {
    let novoLivro = {
        id: proximoId,
        titulo: req.body.titulo,
        autor: req.body.autor,
        ano: req.body.ano,
    };
    proximoId++;
    livros.push(novoLivro);
    res.status(201).json(novoLivro);
});

app.put("/livros/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i = 0; i < livros.length; i++){
        
        if (livros[i].id === id){
            posicao = i;
            break;
        }
    }

    if (posicao !== -1) {
    livros[posicao].titulo = req.body.titulo;
    livros[posicao].autor = req.body.autor;
    livros[posicao].ano = req.body.ano;
    res.status(200).json(livros[posicao]);
} else {
    res.status(404).json({ mensagem: "livro não encontrado"});
}

});

app.delete("/livros/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i = 0; i < livros.length; i++){
        if (livros[i].id === id) {
            posicao = i;
            break;
        }
    }
    if (posicao !== -1) {
        livros.splice(posicao, 1);
        res.status(200).json({ mensagem: "livro removido"});
    } else {
        res.status(404).json({mensagem: "livro n encontrado"});
    }
});

app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000");
});

