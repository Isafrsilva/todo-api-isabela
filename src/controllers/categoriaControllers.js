const categoriaService = require("../services/categoriaService");

async function listar(req, res, next) {
try {
const categorias = await categoriaService.listarCategorias();
res.status(200).json(categorias);
} catch (err) {
next(err);
}
}

async function buscarPorId(req, res) {
  const categoria = await categoriaService.buscarTarefaPorId(req.params.id);
  if (!categoria) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
}

async function criar(req, res, next) {
try {
const erro = categoriaService.validarCategoria(req.body);
if (erro) {
return res.status(400).json({ erro });}
const novaCategoria = await categoriaService.criarCategoria(req.body);
res.status(201).json(novaCategoria); } catch (err) {
next(err);
}

  const novaTarefa = await categoriaService.criarCategoria(req.body);
  res.status(201).json(novaCategoria);
}

async function atualizar(req, res, next) {
  try {
    const erro = categoriaService.validarCategoria(req.body);
    if (erro) {
      return res.status(400).json({ erro });
    }
    const atualizada = await categoriaService.atualizarCategoria(
      req.params.id,
      req.body
    );
    if (!atualizada) {
      return res.status(404).json({ erro: "Categoria nao encontrada" });
    }
    res.status(200).json(atualizada);
  } catch (err) {
    next(err);
  }
}

async function deletar(req, res) {
  const apagou = await categoriaService.deletarCategoria(req.params.id);
  if (!apagou) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(204).send();
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  deletar,
};
