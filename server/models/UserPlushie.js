const { DataTypes } = require("sequelize");
const sequelize = require('../config/connection');

const UserPlushie = sequelize.define("UserPlushie", {
    id: {
        type: DataTypes.UUID,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: "unique_user_plushie",
        references: {
            model: "Users",
            key: "id",
        },
    },
    plushie_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: "unique_user_plushie",
        references: {
            model: "Plushies",
            key: "id",
        },
    },
    character_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: "unique_user_plushie",
        references: {
            model: "Characters",
            key: "id",
        },
    },
    acquired: {
        type: DataTypes.BOOLEAN,
    },
    amountAcquired: {
        type: DataTypes.INTEGER
    }

})
module.exports = UserPlushie;