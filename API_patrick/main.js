require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const app = express();
const prisma = new PrismaClient();
const PORTA = process.env.PORT || 3000;
const cors = require('cors');
app.use(cors());

app.use(express.json());

// Rota inicial
app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Carros usando Express e Prisma' });
});

// 📘 LISTAR TODOS OS CARROS
app.get('/carros', async (req, res) => {
  const carros = await prisma.carros.findMany({ orderBy: { id: 'desc' } });
  res.json(carros);
});

// 📘 LISTAR UM CARRO POR ID
app.get('/carros/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const carro = await prisma.carros.findUnique({ where: { id } });
  if (!carro) return res.status(404).json({ erro: 'Carro não encontrado' });
  res.json(carro);
});

// ➕ CRIAR UM NOVO CARRO
app.post('/carros', async (req, res) => {
  const { modelo, ano, marca } = req.body;

  if (!modelo || !ano || !marca)
    return res.status(400).json({ erro: 'Campos modelo, ano e marca são obrigatórios' });

  const novo = await prisma.carros.create({
    data: { modelo, ano: parseInt(ano), marca }
  });

  res.status(201).json(novo);
});

// ✏️ ATUALIZAR UM CARRO
app.put('/carros/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const { modelo, ano, marca } = req.body;

  try {
    const atualizado = await prisma.carros.update({
      where: { id },
      data: { modelo, ano: parseInt(ano), marca }
    });
    res.json(atualizado);
  } catch (erro) {
    res.status(404).json({ erro: 'Carro não encontrado' });
  }
});

// 🗑️ DELETAR UM CARRO
app.delete('/carros/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.carros.delete({ where: { id } });
    res.status(204).send();
  } catch (erro) {
    res.status(404).json({ erro: 'Carro não encontrado' });
  }
});

// Servidor
app.listen(PORTA, () => console.log(`🚗 Servidor rodando na porta ${PORTA}`));
