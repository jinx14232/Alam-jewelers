
import React from 'react';
import { useParams } from 'react-router-dom';
import ProductDetails from '../../../shared/ProductDetails.jsx';
import { apiFetch } from '../../../shared/api.js';
export default function ProductDetail() {

    const { id } = useParams();
    const [product, setProduct] = React.useState({})
    const [loading, setLoading] = React.useState(true)

    React.useEffect(() => {

        async function getProduct() {
            try {

                const result = await apiFetch(`/client/product/${id}`)
                console.log('recieved product: ', result.data)
                setProduct(result.data)

            } catch (error) {
                console.error(error)
                alert(error.message)
            }
            finally {
                setLoading(false)
            }
        }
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
        />
    )
}