const db = require('../config/db');
const bcrypt = require('bcrypt');

const saltRounds = 10;

const AuthService = {

    // ==============================
    // REGISTER
    // ==============================
    register: async (userData) => {

        const { username, fullname, email, pass, avatar } = userData;

        const [exist] = await db.execute(
            'SELECT user_id FROM db_users WHERE username = ? OR email = ?',
            [username, email]
        );

        if (exist.length) {
            throw new Error('Username or email already exists');
        }

        const hashedPass = await bcrypt.hash(pass, saltRounds);

        const [result] = await db.execute(
            `INSERT INTO db_users
            (username, fullname, email, pass, avatar, status, trash, user_type)
            VALUES (?, ?, ?, ?, ?, 1, 0, 'user')`,
            [username, fullname, email, hashedPass, avatar || null]
        );

        return {
            user_id: result.insertId,
            username,
            fullname,
            email,
            avatar
        };

    },

    // ==============================
    // LOGIN
    // ==============================
    login: async (username, pass) => {

        const [users] = await db.execute(
            'SELECT * FROM db_users WHERE username = ? AND trash = 0',
            [username]
        );

        if (!users.length) {
            throw new Error('User not found');
        }

        const user = users[0];

        const match = await bcrypt.compare(pass, user.pass);

        if (!match) {
            throw new Error('Invalid password');
        }

        return {
            user_id: user.user_id,
            username: user.username,
            fullname: user.fullname,
            email: user.email,
            avatar: user.avatar,
            user_type: user.user_type,
            admin_level: user.admin_level
        };

    },

    // ==============================
    // PROFILE
    // ==============================
    getProfile: async (userId) => {

        const [rows] = await db.execute(
            `SELECT user_id, username, fullname, email, avatar, user_type
             FROM db_users
             WHERE user_id = ?`,
            [userId]
        );

        return rows[0];

    },
    

    // ==============================
    // UPDATE PROFILE
    // ==============================
  updateProfile: async (userId, data) => {

    const username = data.username ?? null;
    const fullname = data.fullname ?? null;
    const email = data.email ?? null;
    const avatar = data.avatar ?? null;

    await db.execute(
        `UPDATE db_users
         SET username = ?, fullname = ?, email = ?, avatar = ?
         WHERE user_id = ?`,
        [username, fullname, email, avatar, userId]
    );

    return {
        message: "Profile updated successfully"
    };

},

    // ==============================
    // CHANGE PASSWORD
    // ==============================
    changePassword: async (userId, oldPass, newPass) => {

        const [users] = await db.execute(
            'SELECT pass FROM db_users WHERE user_id = ?',
            [userId]
        );

        if (!users.length) {
            throw new Error('User not found');
        }

        const user = users[0];

        const match = await bcrypt.compare(oldPass, user.pass);

        if (!match) {
            throw new Error('Old password is incorrect');
        }

        const hashedPass = await bcrypt.hash(newPass, saltRounds);

        await db.execute(
            'UPDATE db_users SET pass = ? WHERE user_id = ?',
            [hashedPass, userId]
        );

        return {
            message: "Password changed successfully"
        };

    }

};

module.exports = AuthService;