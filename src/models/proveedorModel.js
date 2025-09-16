const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/sequelizeConfig'); // Importa la instancia de sequelize
const ProveedorModel = sequelize.define('ProveedorModel', {

    id_proveedor: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    telefono: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    direccion: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    }, {
    tableName: 'proveedores',
    timestamps: false,
   });
module.exports = ProveedorModel;