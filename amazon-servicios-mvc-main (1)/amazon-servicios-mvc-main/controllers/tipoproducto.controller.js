const { TipoProducto } = require('../models')

//crear tipo de producto
exports.create = async (req, res) => {
    const { tipo } = req.body;

    // Verificar si ya existe
    const existente = await TipoProducto.findOne({ where: { tipo } });

    if (existente) {
        return res.status(200).json({
            message: `El tipo de producto '${tipo}' ya existe`,
            tipoproducto: existente,
            idempotente: true
        });
    }

    // Si no existe, crear
    const tipoproducto = await TipoProducto.create(req.body);

    return res.status(201).json({
        message: `El tipo de producto '${tipoproducto.tipo}' fue creado correctamente`,
        tipoproducto,
        idempotente: false
    });
}


// leer todos
exports.getAll = async (req, res) => {
    const tipos = await TipoProducto.findAll({
        where: { estado: 1 }
    });
    res.status(200).json(tipos);
};

//leer por id
exports.getById = async (req, res) => {
    const tipoproducto = await TipoProducto.findByPk(req.params.id);
    res.status(200).json(tipoproducto);
};

// actualizar
exports.update = async (req, res) => {
    await TipoProducto.update(req.body, {
        where: { id: req.params.id }
    });

    const bodyRespuesta = {
        message: 'El tipo de producto fue actualizado correctamente'
    };

    res.status(200).json(bodyRespuesta);
};

// delete lógico
exports.remove = async (req, res) => {
    await TipoProducto.update(
        { estado: 0 },
        {
            where: { id: req.params.id }
        }
    );

    const bodyRespuesta = {
        message: 'El tipo de producto fue eliminado correctamente'
    };

    res.status(200).json(bodyRespuesta);
};
