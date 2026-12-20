const { DataTypes } = require("sequelize");
const sequelize = require('../config/connection');

const File = sequelize.define("File", {
    id: {
        type: DataTypes.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    category: {
        type: DataTypes.ENUM(
            "MemoryImage",
            "MemoryVideo",
            "KittyCard",
            "Plushie"
        ),
        allowNull: false
    },
    mimeType: {
        type: DataTypes.STRING
    },
    storageKey: {
        type: DataTypes.STRING
    },
    fileName: {
        type: DataTypes.STRING
    },
    fileSize: {
        type: DataTypes.BIGINT,
        allowNull: false
    },
    fileHash: {
        type: DataTypes.STRING
    },
    blurHash: {
        type: DataTypes.STRING
    },
    formats: {
        type: DataTypes.JSONB
    },
    displayName: {
        type: DataTypes.STRING
    },
    description: {
        type: DataTypes.STRING
    },
    bucketName: {
        type: DataTypes.STRING
    }
})

module.exports = File;