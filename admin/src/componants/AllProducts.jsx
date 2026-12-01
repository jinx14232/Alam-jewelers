
import { NavLink } from 'react-router-dom'
import Header from './Header'
import react from 'react'
import Loader from '../../../shared/Loader'
import InventoryCard from './InventoryCard'
import { apiFetch } from '../../../shared/api'


export default function () {

    const [products, setProducts] = react.useState([])
    const [loading, setLoading] = react.useState(true)
    const [tracker, setTracker] = react.useState(0)

    const [deletingItems, setDeletingItems] = react.useState(false)
    const [featuring, setFeaturing] = react.useState(false)


    react.useEffect(() => {
        console.log('refetching products')
        setLoading(true)
        async function getProducts() {
            try {
                const result = await apiFetch(`/admin/allProducts`)
                setProducts(result.data)

            } catch (e) {
                console.log(error)
                alert(e.message)
            } finally {
                setLoading(false)
            }
        }
        getProducts()

    }, [tracker])

    async function handleDelete(item, _) {

        setDeletingItems(true)
        try {

            const result = await apiFetch(`/admin/product/${item.id}`, {
                method: 'DELETE'
            })

            alert(result.message)
            setTracker(prev => prev + 1)

        } catch (error) {
            console.log(error)
            alert('Error occoured')
        }
        finally {
            setDeletingItems(false)
        }
    }

    async function handleFeature(product, _) {
        setFeaturing(true)
        product = { ...product, isFeatured: !product.isFeatured }
        try {

            const result = await apiFetch(`/admin/updateFeatureProduct`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: product.id,
                    isFeatured: product.isFeatured
                })
            })
            alert(result.message)

            onFeature(product)

        } catch (error) {

            console.log(error)
            alert(error.message)

        } finally {
            setFeaturing(false)
        }
    }

    function onFeature(pro) {

        setProducts(prev =>
            prev.map(product =>
                product.id === pro.id
                    ? { ...product, isFeatured: pro.isFeatured }
                    : product
            )
        )
    }

    return (
        <>
            {(deletingItems && <Loader variant='screen' message='Deleting Item...' />) || (featuring && <Loader variant='screen' message='Updating Feature Status' />)}

            <div className="admin-page">
                <div className="bread-crumbs">
                    <NavLink to="/" end>
                        Dashboard
                    </NavLink>
                    <span> / </span>
                    <NavLink to="/admin/inventory/products" end>
                        All Products
                    </NavLink>
                </div>
                <Header
                    heading='All Products'
                    subHeading='Show Case of all uploaded products'
                />
                <section className="add-form">
                    <section className="form-section">
                        <h2>Jewellery</h2>

                        {loading ? <Loader variant='section' message='Loading Jewellery...' /> :
                            <>
                                {products.length > 0 ?
                                    <div className="grid">

                                        {
                                            products.map((item, id) => (
                                                <InventoryCard
                                                    key={id}
                                                    item={item}
                                                    isProduct={true}
                                                    handleDelete={handleDelete}
                                                    handleFeature={handleFeature}
                                                />
                                            ))
                                        }

                                    </div>
                                    :
                                    <p className="empty-inventory">
                                        No items found.
                                    </p>
                                }
                            </>
                        }

                    </section>
                </section>

            </div>

        </>
    )
}