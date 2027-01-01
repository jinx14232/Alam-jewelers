import express from "express"
import db from "../../database/db.js"
import multer from 'multer'
import { uploadMedia, deleteMedia } from '../../utils/uploadImage.js'
import { successResponse, errorResponse } from '../../utils/response.js'

const router = express.Router()

const upload = multer({
    storage: multer.memoryStorage()
})

router.post('/setSettings', (req, res) => {
    const { changed } = req.body
    const updateSetting = db.prepare(`
        UPDATE business_settings
        SET setting_value = ?
        WHERE setting_key = ?
    `)
    db.exec('BEGIN TRANSACTION')
    try {
        const updateSettings = (changes) => {
            for (const [key, value] of Object.entries(changes)) {
                updateSetting.run(value, key.toString())
            }
        }
        updateSettings(changed)
        db.exec('COMMIT')
        return successResponse(
            res,
            'Updated successfully',
        )

    } catch (error) {
        db.exec('ROLLBACK')
        console.log('Setting change error ', error)
        return errorResponse(
            res,
            'Could not Update Setting!'
        )
    }
})

router.get('/me', (req, res) => {

    return successResponse(res, 'Authentication successful', {
        authenticated: true,
        admin: {
            id: req.admin.id,
            name: req.admin.name
        }
    }, 200)
})
router.delete('/poster', async (req, res) => {

    const { public_id, id } = req.body
    db.exec('BEGIN TRANSACTION')
    try {
        const result = db.prepare(`
            DELETE FROM announcements
            WHERE id = ?
        `).run(id)

        if (result.changes === 0) {
            throw new Error('Poster not found')
        }

        if (public_id) {
            await deleteMedia(public_id);
        }

        db.exec('COMMIT')
        return successResponse(
            res,
            'Poster deleted successfully',
        )

    } catch (error) {
        db.exec('ROLLBACK')
        console.log('poster deletion ', error)
        return errorResponse(
            res,
            'Could not delete Poster'
        )
    }

})
router.get('/announcements', (req, res) => {
    try {
        const data = db.prepare(`SELECT * FROM announcements`).all()
        return successResponse(res, 'Posters data', data)
    } catch (error) {
        console.error('get poster error:', e)
        return errorResponse(
            res,
            'Could not get posters'
        )
    }
})
router.post('/makeAnnouncement', upload.array('image', 1), async (req, res) => {
    db.exec('BEGIN TRANSACTION')
    try {

        const imageData = await Promise.all(
            req.files.map(file => uploadMedia(file))
        )

        const posterId = db.prepare(`
            INSERT INTO announcements(image_url, public_id) VALUES (?,?)
        `).run(imageData[0].url, imageData[0].public_id)

        db.exec('COMMIT')

        return successResponse(
            res,
            'Poster Uploaded',
            { posterId }
        )

    } catch (e) {
        db.exec('ROLLBACK')
        console.error('Insert poster error:', e)
        return errorResponse(
            res,
            'Could not upload announcement'
        )
    }
})

router.post('/addproduct', upload.fields([
    { name: 'images', maxCount: 5 },
    { name: 'video', maxCount: 1 }
]), async (req, res) => {

    const {
        name,
        code,
        description,
        gender,
        category_id,
        metalInfo,
        stoneInfo,
        availability
    } = req.body

    const metals = JSON.parse(metalInfo);
    const stones = stoneInfo ? JSON.parse(stoneInfo) : []

    try {

        const imagesData = await Promise.all(
            req.files.images.map(file => uploadMedia(file))
        )

        const videoData = req.files.video ?
            await uploadMedia(req.files.video[0], 'video') :
            null

        const productId = insertProduct({ name, code, description, gender, category_id, availability }, metals, imagesData, videoData, stones)

        return successResponse(
            res,
            'Product added successfully',
            { productId }
        )

    } catch (e) {
        console.error('Insert product error:', e)
        return errorResponse(
            res,
            'Could not insert product'
        )
    }

})

router.post('/addbar', upload.array('image', 1), async (req, res) => {

    const {
        metal,
        weight,
        weight_unit,
        brand,
        fineness,
        code,
        karat,
        availability
    } = req.body

    const name = weight + ' ' + weight_unit + ' ' + brand + ' ' + metal + ' bar'

    db.exec('BEGIN TRANSACTION')
    try {

        const imageData = await Promise.all(
            req.files.map(file => uploadMedia(file))
        )

        const barId = db.prepare(`
            INSERT INTO bars(name, metal, weight, weight_unit, brand, fineness, karat, bar_code, image_url, public_id, availability) VALUES 
            (?,?,?,?,?,?,?,?,?,?,?)
        `).run(name, metal, weight, weight_unit, brand, fineness, karat, code, imageData[0].url, imageData[0].public_id, availability)

        db.exec('COMMIT')

        return successResponse(
            res,
            'Bar added successfully',
            { barId }
        )

    } catch (e) {
        db.exec('ROLLBACK')
        console.error('Insert bar error:', e)
        return errorResponse(
            res,
            'Could not insert bar'
        )
    }

})

router.get('/overview', (req, res) => {

    try {
        //total product
        const totalProducts = db.prepare(`
            SELECT COUNT(*) AS totalProducts FROM products
        `).get()

        //total bars
        const totalBars = db.prepare(`
            SELECT COUNT(*) AS totalBars FROM bars
        `).get()

        //total cats
        const totalCat = db.prepare(`
            SELECT COUNT(*) AS totalCat FROM categories
        `).get()

        //total metals
        const totalMetals = db.prepare(`
            SELECT COUNT(*) AS totalMetals FROM metals
        `).get()

        const totalStonesPro = db.prepare(`
            SELECT COUNT(DISTINCT product_id) AS totalStonesPro
            FROM product_stones
        `).get()

        const categoryGroup = db.prepare(`
        SELECT
        a.audience,
        COUNT(p.id) AS total
        FROM (
            SELECT 'women' AS audience
            UNION ALL SELECT 'men'
            UNION ALL SELECT 'newBorn'
        )a
        LEFT JOIN products p
        ON p.gender = a.audience
        GROUP BY a.audience;
        `).all()

        return successResponse(
            res,
            'Overview data',
            {
                totalProducts,
                totalBars,
                totalCat,
                totalMetals,
                categoryGroup,
                totalStonesPro
            }
        )
    } catch (e) {
        console.error('overview error:', e)
        return errorResponse(
            res,
            'Could not fetch overview data'
        )
    }

})

router.get('/allProducts', (_, res) => {
    try {
        const products = getInventoryProducts(-1)

        return successResponse(
            res,
            'All Products Data',
            products
        )

    } catch (error) {

        console.log('all products error', error)
        return errorResponse(
            res,
            'Could not fetch all products'
        )
    }
})

router.get('/allBars', (_, res) => {
    try {

        const bars = getInventoryBars(-1)
        return successResponse(
            res,
            'All Bars Data',
            bars
        )

    } catch (e) {
        console.log('all bars error', error)
        return errorResponse(
            res,
            'Could not fetch all bars'
        )
    }
})
router.patch('/barAvailability', (req, res) => {

    const { id, status } = req.body

    db.exec('BEGIN TRANSACTION')
    try {

        const result = db.prepare(`
            UPDATE bars
            SET availability = ?
            WHERE id = ?
        `).run(status, id)

        if (result.changes == 0) {
            throw new Error('Could not change availability status, result.changes is 0')
        }
        else {
            db.exec('COMMIT')
            return successResponse(
                res,
                'Updated availability status successfully',
            )
        }

    } catch (error) {
        db.exec('ROLLBACK')
        console.log('availability update error ', error)
        return errorResponse(
            res,
            'Could not change availability status'
        )

    }
})
router.patch('/productAvailability', (req, res) => {

    const { id, status } = req.body

    db.exec('BEGIN TRANSACTION')
    try {

        const result = db.prepare(`
            UPDATE products
            SET availability = ?
            WHERE id = ?
        `).run(status, id)

        if (result.changes == 0) {
            throw new Error('Could not change availability status, result.changes is 0')
        }
        else {
            db.exec('COMMIT')
            return successResponse(
                res,
                'Updated availability status successfully',
            )
        }

    } catch (error) {
        db.exec('ROLLBACK')
        console.log('availability update error ', error)
        return errorResponse(
            res,
            'Could not change availability status'
        )

    }
})


router.patch('/updateFeatureProduct', (req, res) => {

    const { id, isFeatured } = req.body

    db.exec('BEGIN TRANSACTION')
    try {

        const result = db.prepare(`
            UPDATE products
            SET is_featured = ?
            WHERE id = ?
        `).run(isFeatured ? 1 : 0, id)

        if (result.changes == 0) {
            throw new Error('Could not update feature status, result.changes is 0')
        }
        else {
            db.exec('COMMIT')
            return successResponse(
                res,
                'Updated feature status successfully',
            )
        }

    } catch (error) {
        db.exec('ROLLBACK')
        console.log('feature update error ', error)
        return errorResponse(
            res,
            'Could not update feature status'
        )

    }

})

router.patch('/updateFeatureBar', (req, res) => {

    const { id, isFeatured } = req.body

    db.exec('BEGIN TRANSACTION')
    try {

        const result = db.prepare(`
            UPDATE bars
            SET is_featured = ?
            WHERE id = ?
        `).run(isFeatured ? 1 : 0, id)

        if (result.changes == 0) {
            throw new Error('Could not update feature status, result.changes is 0')
        }
        else {
            db.exec('COMMIT')
            return successResponse(
                res,
                'Updated feature status successfully',
            )
        }

    } catch (error) {
        db.exec('ROLLBACK')
        console.log('feature update error ', error)
        return errorResponse(
            res,
            'Could not update feature status'
        )
    }

})

router.delete('/product/:id', async (req, res) => {
    const { id } = req.params

    db.exec('BEGIN TRANSACTION')
    try {

        const imagesID = db.prepare(`
            SELECT public_id
            FROM product_images
            WHERE product_id = ?
        `).all(id)

        const videoID = db.prepare(`
            SELECT video_public_id
            FROM products
            WHERE id = ?
        `).all(id)

        const result = db.prepare(`
            DELETE FROM products
            WHERE id = ?
        `).run(id)

        if (result.changes === 0) {
            throw new Error('Product not found')
        }

        for (const image of imagesID) {
            if (image.public_id) {
                await deleteMedia(image.public_id);
            }
        }

        if (videoID && videoID.video_public_id)
            await deleteMedia(videoID.video_public_id);

        db.exec('COMMIT')
        return successResponse(
            res,
            'Product deleted successfully',
        )

    } catch (err) {
        db.exec('ROLLBACK')
        console.log('product deletion ', err)
        return errorResponse(
            res,
            'Could not delete product'
        )
    }

})
router.delete('/bar/:id', async (req, res) => {
    const { id } = req.params

    db.exec('BEGIN TRANSACTION')
    try {

        const imagesID = db.prepare(`
            SELECT public_id
            FROM bars
            WHERE id = ?
        `).get(id)

        const result = db.prepare(`
            DELETE FROM bars
            WHERE id = ?
        `).run(id)

        const responce = await deleteMedia(imagesID.public_id).catch((error) => {
            console.log('cannot delete', error)
            return null;
        })

        if (result.changes === 0 || responce == null) {
            throw new Error('bar not found')
        }

        db.exec('COMMIT')
        return successResponse(
            res,
            'Bar deleted successfully',
        )

    } catch (err) {
        db.exec('ROLLBACK')
        console.log('bar deletion ', err)
        return errorResponse(
            res,
            'Could not delete bar'
        )
    }

})

router.get('/inventory', (req, res) => {

    try {
        const limit = req.query.limit
            ? Number(req.query.limit)
            : -1

        const products = getInventoryProducts(limit)
        const bars = getInventoryBars(limit)

        return successResponse(
            res,
            'Inventory Data',
            { products, bars }
        )

    } catch (e) {
        console.log('inventory error', e)
        return errorResponse(
            res,
            'Could not fetch inventory'
        )
    }

})

router.post('/changeGoldRate', (req, res) => {

    const { purity, rate } = req.body
    let query;

    if (purity == 18)
        query = db.prepare(`
            UPDATE gold_rates SET price_18 = ?
        `)
    else if (purity == 20)
        query = db.prepare(`
            UPDATE gold_rates SET price_20 = ?
        `)
    else if (purity == 21)
        query = db.prepare(`
            UPDATE gold_rates SET price_21 = ?
        `)
    else if (purity == 22)
        query = db.prepare(`
            UPDATE gold_rates SET price_22 = ?
        `)
    else if (purity == 24)
        query = db.prepare(`
            UPDATE gold_rates SET price_24 = ?
        `)

    db.exec('BEGIN TRANSACTION')
    try {
        query.run(rate)
        db.exec('COMMIT')

        return successResponse(
            res,
            'Rate changed',
        )
    } catch (error) {
        db.exec('ROLLBACK')
        console.log('rate change error', error)

        return errorResponse(
            res,
            'Could not change rate'
        )
    }

})

router.post('/changeIGoldRate', (req, res) => {

    const { rate } = req.body

    db.exec('BEGIN TRANSACTION')
    try {
        db.prepare(`
            UPDATE gold_rates SET international_rate = ?
        `).run(rate);

        db.exec('COMMIT')
        return successResponse(
            res,
            'Rate changed',
        )

    } catch (error) {
        db.exec('ROLLBACK')
        console.log('rate change error', error)

        return errorResponse(
            res,
            'Could not change rate'
        )
    }

})

router.post('/changeExcRate', (req, res) => {

    const { rate } = req.body

    db.exec('BEGIN TRANSACTION')
    try {
        db.prepare(`
            UPDATE gold_rates SET exchange_rate = ?
        `).run(rate);

        db.exec('COMMIT')
        return successResponse(
            res,
            'Rate changed',
        )
    } catch (error) {
        db.exec('ROLLBACK')
        console.log('rate change error', error)

        return errorResponse(
            res,
            'Could not change rate'
        )
    }

})

router.get('/getRates', (req, res) => {

    try {
        const rates = db.prepare(`
    SELECT
        price_18 AS price_18,
        price_20 AS price_20,
        price_21 AS price_21,
        price_22 AS price_22,
        price_24 AS price_24,
        international_rate,
        exchange_rate
    FROM gold_rates
    LIMIT 1
        `).get()

        return successResponse(
            res,
            'Fetched rates',
            rates
        )

    } catch (error) {
        console.log('cannot get rates ', error)

        return errorResponse(
            res,
            'Could not fetch rate'
        )
    }

})

router.post('/addCategory', (req, res) => {
    const { name, audience } = req.body;

    db.exec('BEGIN TRANSACTION')
    try {
        const result = db.prepare(`
            INSERT INTO categories (name, audience)
            VALUES (?, ?)
        `).run(name, audience);

        db.exec('COMMIT')
        return successResponse(
            res,
            'Category added successfully',
            result.lastInsertRowid
        )


    } catch (err) {
        db.exec('ROLLBACK')

        if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return errorResponse(
                res,
                'This category already exists for this audience'
            )
        }

        console.log('category added error', err)

        return errorResponse(
            res,
            'Could not add category'
        )

    }
})


router.delete('/category/:id', (req, res) => {

    const { id } = req.params

    db.exec('BEGIN TRANSACTION')
    try {
        const result = db.prepare(`
            DELETE FROM categories WHERE id = ?
        `).run(id);

        db.exec('COMMIT')
        return successResponse(
            res,
            'Category deleted successfully',
            result.lastInsertRowid
        )

    } catch (err) {
        db.exec('ROLLBACK')
        console.log('category deletion error', err)

        return errorResponse(
            res,
            'Could not delete category'
        )
    }
})

router.get('/featureItems', (_, res) => {

    try {
        const { products, bars } = getFeatureItems()

        return successResponse(
            res,
            'Feature items',
            { products, bars }
        )

    } catch (error) {
        console.log('category deletion error', error)
        return errorResponse(
            res,
            'Failed to retrieve featured items'
        )
    }
})

function getFeatureItems() {

    try {
        const products = db.prepare(`
        SELECT
            p.id,
            p.name,
            p.product_code AS code,
            p.gender AS audience,
            c.name AS category,
            p.is_featured AS isFeatured,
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

        WHERE p.is_featured = 1
        ORDER BY p.id DESC;
        `).all()

        const bars = db.prepare(`
            SELECT
                id,
                name,
                image_url,
                bar_code AS code,
                metal,
                brand,
                weight,
                weight_unit AS unit,
                created_at AS time,
                availability,
                is_featured AS isFeatured
            FROM bars
            WHERE is_featured = 1
            ORDER BY id DESC;
        `).all()

        return { products, bars }

    } catch (error) {
        throw error
    }


}

function getInventoryProducts(limit) {

    try {
        const products = db.prepare(`
        SELECT
            p.id,
            p.name,
            p.product_code AS code,
            p.gender AS audience,
            c.name AS category,
            is_featured AS isFeatured,
            availability,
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
        console.log('all product error', error)
        throw error
    }
}

function getInventoryBars(limit) {

    try {
        const bars = db.prepare(`
            SELECT
                id,
                name,
                image_url,
                bar_code AS code,
                metal,
                brand,
                weight,
                weight_unit AS unit,
                created_at AS time,
                availability,
                is_featured AS isFeatured
            FROM bars
            ORDER BY id DESC
            LIMIT ?;
        `).all(limit)

        return bars
    } catch (error) {
        console.log('all bars error', error)
        throw error
    }

}


function insertProduct(product, metals, imageData, videoData, stoneInfo) {
    db.exec('BEGIN TRANSACTION')
    try {

        const result = db.prepare(
            `INSERT INTO products(name, product_code, description, category_id, gender, video_url, video_public_id, availability) 
        VALUES (?,?,?,?,?,?,?, ?)
        `
        ).run(
            product.name, product.code, product.description, product.category_id, product.gender, videoData?.url || null, videoData?.public_id || null, product.availability
        )

        const lastRowID = result.lastInsertRowid;

        const insertImages = db.prepare(
            `INSERT INTO product_images(product_id, image_url, public_id, is_primary) 
        VALUES (?, ?, ?, ?)
        `
        )

        imageData.forEach((image, idx) => {
            insertImages.run(lastRowID, image.url, image.public_id, idx == 0 ? 1 : 0)
        })

        const insertMetalInfo = db.prepare(
            `INSERT INTO product_metal(product_id, metal_id, details) 
        VALUES (?,?,?)
        `)

        metals.forEach(metal => {
            insertMetalInfo.run(lastRowID, metal.id, JSON.stringify(metal.details))
        })

        if (stoneInfo) {
            const insertStoneInfo = db.prepare(`
                INSERT INTO product_stones(product_id, name, carat) 
                VALUES (?,?,?)
            `)
            stoneInfo.forEach(info =>
                insertStoneInfo.run(lastRowID, info.name, info.carat)
            )
        }
        db.exec('COMMIT')

        return lastRowID

    } catch (error) {

        db.exec('ROLLBACK')
        throw error
    }
}
export default router
