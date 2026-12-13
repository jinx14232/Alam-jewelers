
import { NavLink } from 'react-router-dom'
import Header from './Header'
import react from 'react'
import Loader from '../../../shared/Loader'
import InventoryCard from './InventoryCard'
import { apiFetch } from '../../../shared/api'
import { toast, confirmAction } from '../../../shared/notify'
import { EmptyState, ErrorState } from '../../../shared/StateMessages'


export default function () {

    const [products, setProducts] = react.useState([])
    const [loading, setLoading] = react.useState(true)
    const [tracker, setTracker] = react.useState(0)

    const [deletingItems, setDeletingItems] = react.useState(false)
    const [featuring, setFeaturing] = react.useState(false)

    const [proError, setProError] = react.useState(null)


    react.useEffect(() => {
        getProducts()
    }, [tracker])

    async function handleDelete(item, _) {

        const confirmed = await confirmAction(
            'Delete Product?',
            'This action cannot be undone.',
            'Yes, delete it'
        )
        if (!confirmed) return;

        setDeletingItems(true)
        try {

            const result = await apiFetch(`/admin/auth/product/${item.id}`, {
                method: 'DELETE',
                credentials: 'include'
            })

            if (result.success) {
                toast(result.message)
                setTracker(prev => prev + 1)
            } else
                toast(result.message, 'warning')

        } catch (error) {
            console.log(error)
            toast(error.message, 'warning')
        }
        finally {
            setDeletingItems(false)
        }
    }

    async function handleFeature(product, _) {
        setFeaturing(true)
        product = { ...product, isFeatured: !product.isFeatured }
        try {

            const result = await apiFetch(`/admin/auth/updateFeatureProduct`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: product.id,
                    isFeatured: product.isFeatured
                }),
                credentials: 'include'
            })
            if (result.success) {
                toast(result.message)
                onFeature(bproductar)
            }
            else toast(result.message, 'warning')

        } catch (error) {

            console.log(error)
            toast(e.message, 'warning')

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
                            proError ?
                                <ErrorState
                                    message={proError}
                                    onRetry={getProducts}
                                /> :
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
                                        <EmptyState
                                            title="No Data Found"
                                            message='There are no Items to display'
                                        />
                                    }
                                </>
                        }

                    </section>
                </section>

            </div>

        </>
    )
    async function getProducts() {
        try {
            setLoading(true)
            setProError(null)
            const result = await apiFetch(`/admin/auth/allProducts`, { credentials: 'include' })
            setProducts(result.data)

        } catch (e) {
            setProError(e.message)
            toast(e.message, 'warning')
        } finally {
            setLoading(false)
        }
    }
}