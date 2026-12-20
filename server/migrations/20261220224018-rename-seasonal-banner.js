'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
        await queryInterface.renameColumn(
            "Memories",
            "seasonalBanner",
            "bannerName"
        );
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.renameColumn(
            "Memories",
            "bannerName",
            "seasonalBanner"
        );
    }
};
