const{Dimension} = require('../models')

exports.create = async(req, res) =>{
    const { tamanio } = req.body;
     const existente = await Dimension.findOne({
        where: { tamanio }
    });

     if (existente) {
        return res.status(200).json({
            message: `La dimension '${tamanio}' ya existe`,
            dimension: existente,
            idempotente: true
        });
    }
    const dimension = await Dimension.create(req.body);

    return res.status(201).json({
        message: `La dimension '${dimension.tamanio}' fue creada correctamente`,
        dimension,
        idempotente: false
    });

}

// leer todos
exports.getAll = async (req, res) => {
    const tipos = await Dimension.findAll({
        where: { estado: 1 }
    });
    res.status(200).json(tipos);
};

//leer por id
exports.getById = async (req, res) => {
    const dimension = await Dimension.findByPk(req.params.id);
    res.status(200).json(dimension);
};

// actualizar
exports.update = async (req, res) => {
    await Dimension.update(req.body, {
        where: { id: req.params.id }
    });

    const bodyRespuesta = {
        message: 'La dimensión fue actualizada correctamente'
    };

    res.status(200).json(bodyRespuesta);
};

// delete lógico
exports.remove = async (req, res) => {
    await Dimension.update(
        { estado: 0 },
        {
            where: { id: req.params.id }
        }
    );

    const bodyRespuesta = {
        message: 'La dimensión fue eliminada correctamente'
    };

    res.status(200).json(bodyRespuesta);
};
