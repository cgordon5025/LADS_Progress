const { DataTypes } = require("sequelize");
const sequelize = require('../config/connection');

const KittyCard = sequelize.define("KittyCard", {
    id: {
        type: DataTypes.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    cardSet: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    cardName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    rarity: {
        type: DataTypes.ENUM(
            "Normal",
            "SSR"
        ),
        allowNull: false,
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

module.exports = KittyCard;