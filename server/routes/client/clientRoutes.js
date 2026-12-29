import express from "express"
import db from "../../database/db.js"
import { successResponse, errorResponse } from '../../utils/response.js'

const router = express.Router()

router.get('/announcements', (req, res) => {
    const limit = req.query.limit || -1
    try {

        const posters = db.prepare(`
        SELECT 
            id, 
            image_url AS image, 
            created_at AS date 
        FROM announcements
        LIMIT ?
        `).all(limit)

        return successResponse(
            res,
            'Posters Data',
            posters
        )

    } catch (error) {
        console.error('poster error', error)
        return errorResponse(
            res,
            'Could not fetch announcements'
        )
    }

})

router.get('/barCard', (req, res) => {

    try {

        const bars = db.prepare(`
        SELECT 
            id, 
            name, 
            image_url, 
            metal,
            brand,
            weight,
            availability,
            weight_unit as unit
        FROM bars
        `).all()

        return successResponse(
            res,
            'Bar card Data',
            bars
        )

    } catch (error) {
        console.error('Bar card error', error)
        return errorResponse(
            res,
            'Could not fetch bar card data'
        )
    }

})

router.get('/productCard', (req, res) => {

    try {
        const products = db.prepare(`
            SELECT
                p.id,
                p.name,
                p.gender,
                p.category_id,
                p.availability,
                c.name as category,
                (
                    SELECT pi.image_url
                    FROM product_images pi
                    WHERE pi.product_id = p.id
                    ORDER BY pi.is_primary DESC
                    LIMIT 1
                ) AS image_url,

                (
                    SELECT GROUP_CONCAT(ps.name, ', ')
                    FROM product_stones ps
                    WHERE ps.product_id = p.id
                ) AS stoneNames

            FROM products p
            JOIN categories c
                ON p.category_id = c.id

            ORDER BY p.id DESC
        `).all()

        const metals = db.prepare(`
            SELECT
                product_id,
                metal_id
            FROM product_metal
        `).all()

        const metal_product = new Map()

        metals.forEach(metal => {
            if (!metal_product.has(metal.product_id)) {
                metal_product.set(metal.product_id, []);
            }

            metal_product.get(metal.product_id).push(metal.metal_id);
        })

        const result = products.map(product => ({
            ...product,
            metals: metal_product.get(product.id) || []
        }))

        return successResponse(
            res,
            'Product card Data',
            result
        )

    } catch (error) {
        console.error('product card error', error)
        return errorResponse(
            res,
            'Could not fetch bproductar card data'
        )
    }

})

router.get('/home', (req, res) => {
    try {
        const limit = 3

        const products = getDetailCardProducts(limit)
        const bars = getDetailCardBars(limit)

        return successResponse(
            res,
            'Home Data',
            {
                products,
                bars
            }
        )

    } catch (error) {
        console.error(error)
        return errorResponse(
            res,
            'Home Data Failed'
        )
    }
})

router.get('/featured', (req, res) => {
    try {
        const products = getFeatureProducts()
        const bars = getFeatureBars()
        return successResponse(
            res,
            'Home Data',
            {
                products,
                bars
            }
        )

    } catch (e) {
        console.error(error)
        return errorResponse(
            res,
            'Featured Data Failed'
        )
    }
})

router.get('/product/:id', (req, res) => {

    try {
        const { id } = req.params;

        // Get the product
        const product = db.prepare(`
            SELECT 
                p.id,
                p.name,
                p.description,
                p.gender,
                p.video_url,
                availability,
                p.product_code AS code,
                c.name AS category
            FROM products p
            JOIN categories c ON p.category_id = c.id
            WHERE p.id = ?
        `).get(id);

        // Check if product exists
        if (!product) {
            return errorResponse(
                res,
                'Product nor found'
            )
        }

        // Get product images
        const images = db.prepare(`
            SELECT image_url
            FROM product_images
            WHERE product_id = ?
            ORDER BY id ASC
        `).all(id);

        // Get product metals
        const metals = db.prepare(`
            SELECT
                m.id,
                m.name,
                pm.details
            FROM product_metal pm
            JOIN metals m ON pm.metal_id = m.id
            WHERE pm.product_id = ?
        `).all(id)

        const stoneInfo = db.prepare(`
            SELECT
                stone.name,
                stone.carat
            FROM product_stones stone
            WHERE stone.product_id = ?
        `).all(id)

        // Attach related data
        const result = {
            ...product,
            images,
            metals: metals.map(metal => ({
                id: metal.id,
                name: metal.name,
                details: JSON.parse(metal.details)
            })),
            stoneInfo
        };

        return successResponse(
            res,
            'Product Data',
            result
        )

    } catch (error) {
        console.error(error)
        return errorResponse(
            res,
            'Product failed'
        )
    }

})

router.get('/goldRates', (req, res) => {
    try {
        const rates = db.prepare(`
            SELECT * FROM gold_rates
        `).all()

        return successResponse(
            res,
            'GOld Rate',
            rates
        )

    } catch (error) {
        console.error(error)
        return errorResponse(
            res,
            'Unable to fetch gold rates'
        )

    }
})


router.get('/bar/:id', (req, res) => {

    try {
        const { id } = req.params;

        // Get the product
        const bar = db.prepare(`
            SELECT 
                id, name, metal, weight,
                weight_unit, brand, fineness, availability,
                karat, bar_code AS code, image_url
            FROM bars
            WHERE id = ?
        `).get(id);

        // Check if product exists
        if (!bar) {
            return errorResponse(
                res,
                'Bar not found'
            )
        }

        return successResponse(
            res,
            'Bar Data',
            bar
        )

    } catch (error) {
        console.error(error);
        return errorResponse(
            res,
            'Failed to retrieve bar'
        )

    }

})

function getDetailCardProducts(limit) {

    try {
        const products = db.prepare(`
        SELECT
            p.id,
            p.name,
            p.gender AS audience,
            c.name AS category,
            p.availability,
            created_at AS time,

        (SELECT GROUP_CONCAT(m.name, ', ')
        FROM product_metal pm
        JOIN metals m ON m.id = pm.metal_id
        WHERE pm.product_id = p.id) AS metals,

        (
            SELECT GROUP_CONCAT(ps.name, ', ')
            FROM product_stones ps
            WHERE ps.product_id = p.id
        ) AS stoneNames,

        (SELECT pi.image_url
        FROM product_images pi
        WHERE pi.product_id = p.id
        ORDER BY pi.is_primary DESC
        LIMIT 1) AS image_url

        FROM products p
        JOIN categories c
        ON c.id = p.category_id

        ORDER BY p.id DESC
        LIMIT ?;
        `).all(limit)

        return products
    } catch (error) {
        console.log(error)
        throw error
    }

}

function getDetailCardBars(limit) {
    try {
        const bars = db.prepare(`
            SELECT
                id,
                name,
                image_url,
                availability,
                metal,
                brand
            FROM bars
            ORDER BY id DESC
            LIMIT ?;
        `).all(limit)

        return bars
    } catch (error) {
        console.log(error)
        throw error
    }

}
function getFeatureBars() {
    try {
        const bars = db.prepare(`
            SELECT
                id,
                name,
                image_url,
                metal,
                availability,
                brand
            FROM bars
            WHERE is_featured = 1
            ORDER BY id DESC
        `).all()

        return bars
    } catch (error) {
        console.log(error)
        throw error
    }

}

function getFeatureProducts() {

    try {
        const products = db.prepare(`
        SELECT
            p.id,
            p.name,
            p.gender AS audience,
            availability,
            c.name AS category,
            created_at AS time,

        (SELECT GROUP_CONCAT(m.name, ', ')
        FROM product_metal pm
        JOIN metals m ON m.id = pm.metal_id
        WHERE pm.product_id = p.id) AS metals,

        (
            SELECT GROUP_CONCAT(ps.name, ', ')
            FROM product_stones ps
            WHERE ps.product_id = p.id
        ) AS stoneNames,

        (SELECT pi.image_url
        FROM product_images pi
        WHERE pi.product_id = p.id
        ORDER BY pi.is_primary DESC
        LIMIT 1) AS image_url

        FROM products p
        JOIN categories c
        ON c.id = p.category_id

        WHERE p.is_featured = 1
        ORDER BY p.id DESC;
        `).all()

        return products
    } catch (error) {
        console.log(error)
        throw error
    }
}

export default router