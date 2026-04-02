const { Proveedor } = require('../models');

// crear proveedor
exports.create = async (req, res) => {
    const { nombre, contacto, correo, direccion } = req.body;

    // Verificar si ya existe
    const existente = await Proveedor.findOne({
        where: { nombre }
    });

    if (existente) {
        return res.status(200).json({
            message: `El proveedor '${nombre}' ya existe`,
            proveedor: existente,
            idempotente: true
        });
    }

    // Si no existe crear
    const proveedor = await Proveedor.create(req.body);

    return res.status(201).json({
        message: `El proveedor '${proveedor.nombre}' fue creado correctamente`,
        proveedor,
        idempotente: false
    });
};

// leer todos
exports.getAll = async (req, res) => {
    const todos = await Proveedor.findAll({
        where: { estado: 1 }
    });
    res.status(200).json(todos);
};

// leer por id
exports.getById = async (req, res) => {
    const proveedorEspecifico = await Proveedor.findByPk(req.params.id);
    res.status(200).json(proveedorEspecifico);
};

// actualizar
exports.update = async (req, res) => {
    await Proveedor.update(req.body, {
        where: { id: req.params.id }
    });

    const bodyRespuesta = {
        message: 'El proveedor fue actualizado correctamente'
    };

    res.status(200).json(bodyRespuesta);
};

// delete lógico
exports.remove = async (req, res) => {
    await Proveedor.update(
        { estado: 0 },
        {
            where: { id: req.params.id }
        }
    );

    const bodyRespuesta = {
        message: 'El proveedor de producto fue eliminado correctamente'
    };

    res.status(200).json(bodyRespuesta);
};