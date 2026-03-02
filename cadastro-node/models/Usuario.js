const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  telefone: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Usuario", usuarioSchema);