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
    height: {
        type: DataTypes.STRING
    },
    sign: {
        type: DataTypes.ENUM(
            "Aquarius",
            "Cancer",
            "Taurus",
            "Virgo",
            "Sagittarius",
            "Leo",
            "Gemini",
            "Scorpio",
            "Aries",
            "Capricorn",
            "Libra",
            "Pisces"
        )
    },
    birthDay: { type: DataTypes.INTEGER },
    birthMonth: { type: DataTypes.INTEGER },
    job: {
        type: DataTypes.STRING
    },
    evol: {
        type: DataTypes.STRING
    },
    age: {
        type: DataTypes.INTEGER
    }

});

module.exports = Character;