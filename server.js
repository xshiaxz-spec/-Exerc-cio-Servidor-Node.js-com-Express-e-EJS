import express from 'express';

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', './views');

// Necessário para ler os dados enviados pelo formulário (req.body)
app.use(express.urlencoded({ extended: true }));

// Rota GET: exibe o formulário
app.get('/', (req, res) => {
  res.render('index', {
    titulo: 'Servidor Express + EJS',
    mensagem: null
  });
});

// Rota POST: recebe nome e sobrenome e exibe mensagem personalizada
app.post('/enviar', (req, res) => {
  const { nome, sobrenome } = req.body;

  const mensagem = `HOLAAAAA MUCHACHO, ${nome} ${sobrenome}!`;

  res.render('index', {
    titulo: 'Servidor Express + EJS',
    mensagem: mensagem
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
