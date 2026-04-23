const db = require('../config/db');

const ProductService = {

    getAll: async (filters) => {
        try {

            let {
                page = 1,
                limit = 10,
                name,
                category,
                brand,
                tag,
                status,
                view,
                price_min,
                price_max,
                trash
            } = filters;

            // decode nếu có
            name = name ? decodeURIComponent(name) : name;
            category = category ? decodeURIComponent(category) : category;
            brand = brand ? decodeURIComponent(brand) : brand;
            tag = tag ? decodeURIComponent(tag) : tag;

            // parse number
            page = parseInt(page) || 1;
            limit = parseInt(limit) || 10;

            const offset = (page - 1) * limit;

            // WHERE condition
            let where = "WHERE 1";
            const params = [];

            if (name) {
                where += " AND p.product_name LIKE ?";
                params.push(`%${name}%`);
            }

            if (category) {
                where += " AND c.cat_name LIKE ?";
                params.push(`%${category}%`);
            }

            if (brand) {
                where += " AND b.brand_name LIKE ?";
                params.push(`%${brand}%`);
            }

            if (tag) {
                where += " AND p.tag LIKE ?";
                params.push(`%${tag}%`);
            }

            if (status !== undefined) {
                where += " AND p.status = ?";
                params.push(status);
            }

            if (view !== undefined) {
                where += " AND p.view >= ?";
                params.push(view);
            }

            if (price_min !== undefined) {
                where += " AND p.price >= ?";
                params.push(price_min);
            }

            if (price_max !== undefined) {
                where += " AND p.price <= ?";
                params.push(price_max);
            }

            if (trash !== undefined) {
                where += " AND p.trash = ?";
                params.push(trash);
            }

            // =============================
            // COUNT TOTAL ITEMS
            // =============================

            const countSql = `
                SELECT COUNT(*) AS total
                FROM db_products p
                LEFT JOIN db_categories c ON p.cat_id = c.cat_id
                LEFT JOIN db_brands b ON p.brand_id = b.brand_id
                ${where}
            `;

            const [countResult] = await db.query(countSql, params);

            const totalItems = countResult[0].total;

            // FIX PAGINATION
            const totalPages = Math.ceil(totalItems / limit);

            // =============================
            // GET DATA
            // =============================

            const dataSql = `
                SELECT p.*, c.cat_name, b.brand_name
                FROM db_products p
                LEFT JOIN db_categories c ON p.cat_id = c.cat_id
                LEFT JOIN db_brands b ON p.brand_id = b.brand_id
                ${where}
                ORDER BY p.product_id DESC
                LIMIT ? OFFSET ?
            `;

            const dataParams = [...params, limit, offset];

            const [rows] = await db.query(dataSql, dataParams);

            // RETURN DATA
            return {
                currentPage: page,
                totalPages: totalPages, // sửa lỗi tại đây
                totalItems: totalItems,
                limit: limit,
                data: rows
            };

        } catch (err) {
            throw err;
        }
    },

    // =============================
    // GET BY ID
    // =============================
    getById: async (id) => {

        const [rows] = await db.query(
            `SELECT p.*, c.cat_id, c.cat_name, b.brand_id, b.brand_name 
             FROM db_products p
             LEFT JOIN db_categories c ON p.cat_id = c.cat_id
             LEFT JOIN db_brands b ON p.brand_id = b.brand_id
             WHERE p.product_id = ?`,
            [id]
        );

        return rows;
    },

    // =============================
    // CREATE
    // =============================
    create: async (data) => {

        const result = await db.query(
            `INSERT INTO db_products SET ?`,
            [data]
        );

        return result;
    },

    // =============================
    // UPDATE
    // =============================
    update: async (id, data) => {

        const result = await db.query(
            `UPDATE db_products SET ? WHERE product_id = ?`,
            [data, id]
        );

        return result;
    },

    // =============================
    // DELETE (SOFT DELETE)
    // =============================
    delete: async (id) => {

        await db.query(
            "UPDATE db_products SET trash = 1 WHERE product_id = ?",
            [id]
        );

    },

    // =============================
    // NEW PRODUCTS
    // =============================
    getNewProducts: async (limit = 10) => {

        const [rows] = await db.query(
            `SELECT p.*, c.cat_name, b.brand_name
             FROM db_products p
             LEFT JOIN db_categories c ON p.cat_id = c.cat_id
             LEFT JOIN db_brands b ON p.brand_id = b.brand_id
             WHERE p.trash = 0 AND p.status = 1
             ORDER BY p.created_at DESC
             LIMIT ?`,
            [parseInt(limit)]
        );

        return rows;
    },

    // =============================
    // BEST SELLER
    // =============================
    getBestSeller: async (limit = 10) => {

        const [rows] = await db.query(
            `SELECT p.*, SUM(od.quantity) AS total_sold
             FROM db_products p
             JOIN db_order_details od ON p.product_id = od.product_id
             WHERE p.trash = 0 AND p.status = 1
             GROUP BY p.product_id
             ORDER BY total_sold DESC
             LIMIT ?`,
            [parseInt(limit)]
        );

        return rows;
    },

    // =============================
    // RELATED PRODUCTS
    // =============================
    getRelatedProducts: async (productId, limit = 6) => {

        const [rows] = await db.query(
            `SELECT *
             FROM db_products
             WHERE cat_id = (
                 SELECT cat_id FROM db_products WHERE product_id = ?
             )
             AND product_id != ?
             AND trash = 0
             LIMIT ?`,
            [productId, productId, parseInt(limit)]
        );

        return rows;
    }

};

module.exports = ProductService;