const { DataTypes } = require("sequelize");
const sequelize = require('../config/connection');

const UserMemory = sequelize.define("UserMemory", {
    id: {
        type: DataTypes.UUID,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: "unique_user_memory",
        references: {
            model: "Users",
            key: "id",
        },
    },
    memory_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: "unique_user_memory",
        references: {
            model: "Memories",
            key: "id",
        },
    },
    acquired: {
        type: DataTypes.BOOLEAN,
        default: false
    },
    rank: {
        type: DataTypes.INTEGER, //0-3
        default: 0,
    },
    level: {
        type: DataTypes.INTEGER, //anywhere from 0-80
        default: 0
    },
    ascension: {
        type: DataTypes.INTEGER, //this is hard set to 10,20,40,50,60,70,80
        default: 0
    }

})
module.exports = UserMemory;