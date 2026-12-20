const { DataTypes } = require("sequelize");
const sequelize = require('../config/connection');

const Memory = sequelize.define("Memory", {
    id: {
        type: DataTypes.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: "Memories_name_unique"
    },
    character_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "Characters",
            key: "id",
        },
    },
    bannerType: {
        type: DataTypes.ENUM(
            "Solo",
            "Myth",
            "Seasonal",
            "Promise",
            "Birthday"
        ),
    },
    bannerName: {
        type: DataTypes.STRING
    },
    stellactrum: {
        type: DataTypes.ENUM(
            "Emerald",
            "Amber",
            "Sapphire",
            "Ruby",
            "Violet",
            "Pearl"
        ),
        allowNull: false
    },
    placement: {
        type: DataTypes.ENUM(
            "Solar",
            "Lunar"),
        allowNull: false
    },
    rarity: {
        type: DataTypes.INTEGER,
        default: 3
    },
    talent: {
        type: DataTypes.ENUM(
            "HP_BUFF",
            "DEF_BUFF",
            "ATK_BUFF"
        ),
        allowNull: false
    },
    thumbnail_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
        references: {
            model: "Files",
            key: "id",
        },
    },
    video_id: {
        type: DataTypes.UUID,
        unique: true,
        allowNull: true,
        references: {
            model: "Files",
            key: "id",
        },
    }
})

module.exports = Memory;