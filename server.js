import express from 'express';

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', './views');

// Necessário para ler os dados enviados pelo formulário (req.body)
app.use(express.urlencoded({ extended: true }));

// Rota GET: exibe o formulário
app.get('/', (req, res) => {
  res.render('index', { mensagem: null });
});

// Rota POST: recebe os dados do formulário e exibe mensagem personalizada
app.post('/enviar', (req, res) => {
  const { nomezinho, sobrenome } = req.body;

  const mensagem = `Obrigado, ${nomezinho} ${sobrenome}! Seu cadastro foi recebido com sucesso.`;

  res.render('index', { mensagem });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
