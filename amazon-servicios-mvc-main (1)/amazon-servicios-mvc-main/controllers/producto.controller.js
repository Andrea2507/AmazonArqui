const { Producto } = require('../models');

exports.create = async (req, res) => {
    const { nombre } = req.body;

    const existente = await Producto.findOne({
        where: { nombre }
    });

    if (existente) {
        return res.status(200).json({
            message: `El producto '${nombre}' ya existe`,
            producto: existente,
            idempotente: true
        });
    }

    const producto = await Producto.create(req.body);

    return res.status(201).json({
        message: `El producto '${producto.nombre}' fue creado correctamente`,
        producto,
        idempotente: false
    });
};

// leer todos
exports.getAll = async (req, res) => {
    const todos = await Producto.findAll({
        where: { estado: 1 }
    });
    res.status(200).json(todos);
};

// leer por id
exports.getById = async (req, res) => {
    const productoEspecifico = await Producto.findByPk(req.params.id);
    res.status(200).json(productoEspecifico);
};

// actualizar
exports.update = async (req, res) => {
    await Producto.update(req.body, {
        where: { id: req.params.id }
    });

    const bodyRespuesta = {
        message: 'El producto fue actualizado correctamente'
    };

    res.status(200).json(bodyRespuesta);
};

// delete lógico
exports.remove = async (req, res) => {
    await Producto.update(
        { estado: 0 },
        {
            where: { id: req.params.id }
        }
    );

    const bodyRespuesta = {
        message: 'El producto fue eliminado correctamente'
    };

    res.status(200).json(bodyRespuesta);
};