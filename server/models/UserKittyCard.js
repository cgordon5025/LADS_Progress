const { DataTypes } = require("sequelize");
const sequelize = require('../config/connection');

const UserKittyCard = sequelize.define("UserKittyCard", {
    id: {
        type: DataTypes.UUID,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: "unique_user_kittycard",
        references: {
            model: "Users",
            key: "id",
        },
    },
    kittycard_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: "unique_user_kittycard",
        references: {
            model: "KittyCards",
            key: "id",
        },
    },
    character_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: "unique_user_kittycard",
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
module.exports = UserKittyCard;