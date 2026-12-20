const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const Character = sequelize.define("Character", {
    id: {
        type: DataTypes.UUID,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
   
});

module.exports = Character;