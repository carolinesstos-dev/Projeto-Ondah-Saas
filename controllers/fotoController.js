const fotoModel = require("../models/fotoModel");
const produtoModel = require("../models/produtoModel");

async function index(req, res) {
  const produto = await produtoModel.buscarProdutoPorId(
    req.params.produtoId,
    req.usuarioId,
  );
  if (!produto) return res.status(404).json({ erro: "Produto não encontrado" });
  res.json(await fotoModel.listarFotosPorProduto(req.params.produtoId));
}

async function upload(req, res) {
  const produto = await produtoModel.buscarProdutoPorId(
    req.params.produtoId,
    req.usuarioId,
  );
  if (!produto) return res.status(404).json({ erro: "Produto não encontrado" });

  const existentes = await fotoModel.contarFotosPorProduto(
    req.params.produtoId,
  );
  const arquivos = req.files || [];
  if (existentes + arquivos.length > 3) {
    return res
      .status(400)
      .json({ erro: `Limite de 3 fotos. Já existem ${existentes}.` });
  }

  const criadas = [];
  for (const a of arquivos) {
    const url = `data:${a.mimetype};base64,${a.buffer.toString("base64")}`;
    criadas.push(await fotoModel.criarFoto(req.params.produtoId, url));
  }
  res.status(201).json(criadas);
}

async function remove(req, res) {
  const foto = await fotoModel.buscarFotoComDono(req.params.id);
  if (!foto || foto.usuario_id !== req.usuarioId) {
    return res.status(404).json({ erro: "Foto não encontrada" });
  }
  await fotoModel.excluirFoto(req.params.id);
  res.status(204).send();
}

module.exports = { index, upload, remove };
