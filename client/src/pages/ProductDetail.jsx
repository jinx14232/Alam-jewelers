import React from 'react';
import { useParams } from 'react-router-dom';
import ProductDetails from '../../../shared/ProductDetails.jsx';
import { apiFetch } from '../../../shared/api.js';
import { toast } from '../../../shared/notify.js';

export default function ProductDetail() {

    const { id } = useParams();
    const [product, setProduct] = React.useState({})
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState(null)

    React.useEffect(() => {
        getProduct()
    }, [id])

    const audience = {
        women: 'Women',
        men: 'Men',
        newBorn: 'New Born'
    }

    const breadCrumbs = [
        {
            name: 'Home',
            link: '/'
        },
        {
            name: audience[product.gender],
            link: `/collection?tab=${product.gender}`
        },
        {
            name: product.category,
            link: `/collection?tab=${product.gender}`
        },
        {
            name: product.code,
            link: ''
        }

    ]
    return (
        <ProductDetails
            loading={loading}
            breadCrumbs={breadCrumbs}
            product={product}
            error={error}
            refresh={getProduct}
        />
    )
    async function getProduct() {
        try {
            setLoading(true)
            setError(null)
            const result = await apiFetch(`/client/product/${id}`)
            setProduct(result.data)

        } catch (error) {
            setError(error.message)
            toast(error.message)
        }
        finally {
            setLoading(false)
        }
    }
}