const express = require('express')
const controller = require('../controllers/tipoproducto.controller')

const router = express.Router()

// Crear
router.post('/', controller.create)

// Leer todos
router.get('/', controller.getAll)

// Leer por id
router.get('/:id', controller.getById)

// Actualizar
router.put('/:id', controller.update)

// Eliminar lógico
router.delete('/:id', controller.remove)

module.exports = router
