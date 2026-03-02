const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

mongoose.connect("mongodb://127.0.0.1:27017/cadastroDB")
.then(() => console.log("Conectado ao MongoDB"))
.catch(err => console.log(err));

const Usuario = require("./models/Usuario");


// ================== CREATE ==================
app.post("/usuarios", async (req, res) => {
  try {
    const { nome, email, telefone } = req.body;

    if (!nome || !email) {
      return res.status(400).send("Nome e Email são obrigatórios!");
    }

    const novoUsuario = await Usuario.create({
      nome,
      email,
      telefone
    });

    res.redirect("/");

  } catch (error) {
    res.status(500).send("Erro ao cadastrar");
  }
});


// ================== READ ==================
app.get("/usuarios", async (req, res) => {
  try {
    const usuarios = await Usuario.find()
      .sort({ createdAt: -1 }); // mais recente primeiro

    res.json(usuarios);
  } catch (error) {
    res.status(500).send("Erro ao buscar usuários");
  }
});


// ================== UPDATE ==================
app.put("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const usuarioAtualizado = await Usuario.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.json(usuarioAtualizado);

  } catch (error) {
    res.status(500).send("Erro ao atualizar");
  }
});


// ================== DELETE ==================
app.delete("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await Usuario.findByIdAndDelete(id);

    res.send("Usuário excluído com sucesso");

  } catch (error) {
    res.status(500).send("Erro ao excluir");
  }
});


// ================== BUSCA POR NOME ==================
app.get("/usuarios/busca", async (req, res) => {
  try {
    const { nome } = req.query;

    const usuarios = await Usuario.find({
      nome: { $regex: nome, $options: "i" }
    });

    res.json(usuarios);

  } catch (error) {
    res.status(500).send("Erro na busca");
  }
});


app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});