const Memory = require("./Memory");
const UserMemory = require("./UserMemory");
const User = require("./User");
const UserPlushie = require("./UserPlushie");
const Plushie = require("./Plushie");
const KittyCard = require("./KittyCard");
const File = require("./File");
const UserKittyCard = require("./UserKittyCard");
const Character = require("./Character");


User.hasMany(UserMemory, {
    foreignKey: 'user_id'
})

UserMemory.belongsTo(User, {
    foreignKey: "user_id",
    onDelete: "CASCADE"
})

Memory.hasMany(UserMemory, {
    foreignKey: 'memory_id'
})

UserMemory.belongsTo(Memory, {
    foreignKey: "memory_id",
    onDelete: "RESTRICT"
})

Character.hasMany(Memory, {
    foreignKey: "character_id"
});
Memory.belongsTo(Character, {
    foreignKey: "character_id"
});

//plushie
User.hasMany(UserPlushie, {
    foreignKey: 'user_id'
})
Plushie.hasMany(UserPlushie, {
    foreignKey: 'plushie_id'
})
Character.hasMany(UserPlushie, {
    foreignKey: "character_id"
})
UserPlushie.belongsTo(User, {
    foreignKey: "user_id",
    onDelete: "CASCADE"
})

UserPlushie.belongsTo(Plushie, {
    foreignKey: "plushie_id",
    onDelete: "RESTRICT"
})
UserPlushie.belongsTo(Character, {
    foreignKey: "character_id",
    onDelete: "RESTRICT"
})
//now on to kitty cards
User.hasMany(UserKittyCard, {
    foreignKey: 'user_id'
})
KittyCard.hasMany(UserKittyCard, {
    foreignKey: 'kittycard_id'
})
Character.hasMany(UserKittyCard, {
    foreignKey: 'character_id'
})
UserKittyCard.belongsTo(User, {
    foreignKey: "user_id",
    onDelete: "CASCADE"
})
UserKittyCard.belongsTo(Character, {
    foreignKey: "character_id",
    onDelete: "RESTRICT"
})
UserKittyCard.belongsTo(KittyCard, {
    foreignKey: "kittycard_id",
    onDelete: "RESTRICT"
})

//file associations
KittyCard.belongsTo(File, {
    foreignKey: "file_id",
    onDelete: "RESTRICT"

});

File.hasOne(KittyCard, {
    foreignKey: "file_id"
});

Plushie.belongsTo(File, {
    foreignKey: "file_id",
    onDelete: "RESTRICT"

});

File.hasOne(Plushie, {
    foreignKey: "file_id"
})

Memory.belongsTo(File, {
    as: "video",
    foreignKey: "video_id",
    onDelete: "RESTRICT"

});

Memory.belongsTo(File, {
    as: "thumbnail",
    foreignKey: "thumbnail_id",
    onDelete: "RESTRICT"

});

File.hasOne(Memory, {
    as: "memoryVideo",
    foreignKey: "video_id"
});

File.hasOne(Memory, {
    as: "memoryThumbnail",
    foreignKey: "thumbnail_id"
});

module.exports = { File, Character, Memory, Plushie, KittyCard, User, UserKittyCard, UserMemory, UserPlushie }