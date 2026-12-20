const { DataTypes } = require("sequelize");
const sequelize = require('../config/connection');

const Plushie = sequelize.define("Plushie", {
    id: {
        type: DataTypes.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    baseName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    variantName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    clawType: {
        type: DataTypes.ENUM(
            "TwoProng",
            "ThreeProng"
        ),
        allowNull: false,
    },
    isSignature: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    file_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unqiue: true,
        references: {
            model: "Files",
            key: "id",
        },
    }
})

module.exports = Plushie;