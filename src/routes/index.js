const express = require('express');
const router = express.Router(); // <--- TEM que vir antes de usar o "router"

const categoriaRoutes = require('./categoriaRoutes');
const tarefaRoutes = require('./tarefaRoutes');

router.use('/categorias', categoriaRoutes); // <--- Só depois de criar o router
router.use('/tarefas', tarefaRoutes);

module.exports = router;
