'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add 'user' to the role enum and set default value
     */
    
    // First, we need to drop the existing enum constraint and recreate it
    // This is necessary because PostgreSQL doesn't allow direct modification of enum types
    
    // For PostgreSQL
    if (queryInterface.sequelize.getDialect() === 'postgres') {
      // Add the new enum value
      await queryInterface.sequelize.query(
        "ALTER TYPE \"enum_users_role\" ADD VALUE 'user';"
      );
      
      // Set default value for the role column
      await queryInterface.changeColumn('users', 'role', {
        type: Sequelize.ENUM('admin', 'staff', 'user'),
        allowNull: false,
        defaultValue: 'user'
      });
    } 
    // For MySQL
    else if (queryInterface.sequelize.getDialect() === 'mysql') {
      await queryInterface.changeColumn('users', 'role', {
        type: Sequelize.ENUM('admin', 'staff', 'user'),
        allowNull: false,
        defaultValue: 'user'
      });
    }
    // For SQLite (development)
    else {
      // SQLite doesn't have native ENUM support, so we just update the column
      await queryInterface.changeColumn('users', 'role', {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'user',
        validate: {
          isIn: [['admin', 'staff', 'user']]
        }
      });
    }
  },

  async down(queryInterface, Sequelize) {
    /**
     * Revert the role enum back to only 'admin' and 'staff'
     */
    
    // First, update any existing 'user' roles to 'staff' to avoid constraint violations
    await queryInterface.sequelize.query(
      "UPDATE users SET role = 'staff' WHERE role = 'user';"
    );
    
    // For PostgreSQL
    if (queryInterface.sequelize.getDialect() === 'postgres') {
      // We can't remove enum values in PostgreSQL easily, so we recreate the enum
      await queryInterface.sequelize.query('ALTER TABLE users ALTER COLUMN role DROP DEFAULT;');
      await queryInterface.sequelize.query('ALTER TABLE users ALTER COLUMN role TYPE VARCHAR(10);');
      await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_users_role";');
      await queryInterface.sequelize.query("CREATE TYPE \"enum_users_role\" AS ENUM ('admin', 'staff');");
      await queryInterface.changeColumn('users', 'role', {
        type: Sequelize.ENUM('admin', 'staff'),
        allowNull: false
      });
    }
    // For MySQL
    else if (queryInterface.sequelize.getDialect() === 'mysql') {
      await queryInterface.changeColumn('users', 'role', {
        type: Sequelize.ENUM('admin', 'staff'),
        allowNull: false
      });
    }
    // For SQLite
    else {
      await queryInterface.changeColumn('users', 'role', {
        type: Sequelize.STRING,
        allowNull: false,
        validate: {
          isIn: [['admin', 'staff']]
        }
      });
    }
  }
};