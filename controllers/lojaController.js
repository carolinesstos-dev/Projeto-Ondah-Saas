const lojaModel = require("../models/lojaModel");

async function listarProdutos(req, res) {
  const { tamanho, cor, modelo, codigo } = req.query;
  const produtos = await lojaModel.listarProdutosDaLoja(req.params.usuarioId, {
    tamanho,
    cor,
    modelo,
    codigo,
  });
  res.json(produtos);
}

module.exports = { listarProdutos };
