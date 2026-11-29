
import { NavLink } from 'react-router-dom'
import Header from './Header'
import react from 'react'
import Loader from './Loader'
import InventoryCard from './InventoryCard'
import { apiFetch } from '../api'


export default function () {

    const [bars, setBars] = react.useState([])
    const [loading, setLoading] = react.useState(true)
    const [tracker, setTracker] = react.useState(0)

    const [deletingItems, setDeletingItems] = react.useState(false)
    const [featuring, setFeaturing] = react.useState(false)

    react.useEffect(() => {

        async function getBars() {
            try {
                const response = await apiFetch(`/admin/allBars`)

                if (!response.ok) {
                    alert('Error occoured')
                    throw new Error('Failed to fetch bars')
                }

                const res = await response.json()
                setBars(res.bars)

            } catch (e) {
                console.log(error)
                alert('Error occoured')
            } finally {
                setLoading(false)
            }
        }
        getBars()

    }, [tracker])

    async function handleDelete(item, _) {

        setDeletingItems(true)
        try {

            const response = await apiFetch(`/admin/bar/${item.id}`, {
                method: 'DELETE'
            })

            if (!response.ok) {
                alert('Error occoured')
                throw new Error('Failed to delete product/bar')
            }

            const res = await response.json()

            if (res.error) {
                setDeletingItems(false)
                alert(res.error)
                return
            }

            setDeletingItems(false)
            alert(res.message)
            setTracker(prev => prev + 1)

        } catch (error) {
            console.log(error)
            alert('Error occoured')
            setDeletingItems(false)
        }
    }

    async function handleFeature(bar, _) {

        setFeaturing(true)
        bar = { ...bar, isFeatured: !bar.isFeatured }
        try {

            const response = await apiFetch(`/admin/updateFeatureBar`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: bar.id,
                    isFeatured: bar.isFeatured
                })
            })

            if (!response.ok) {
                alert('Error occoured')
                throw new Error('Failed to feature product')
            }

            const res = await response.json()
            alert(res.message)

            onFeature(bar)

        } catch (error) {

            console.log(error)
            alert('Error occoured')

        } finally {
            setFeaturing(false)
        }
    }
    function onFeature(bar) {

        setBars(prev =>
            prev.map(product =>
                product.id === bar.id
                    ? { ...product, isFeatured: bar.isFeatured }
                    : product
            )
        )
    }

    return (
        <>
            {(deletingItems || featuring) && <Loader />}

            <div className="admin-page">
                <div className="bread-crumbs">
                    <NavLink to="/" end>
                        Dashboard
                    </NavLink>
                    <span> / </span>
                    <NavLink to="/admin/inventory/bars" end>
                        All Bars
                    </NavLink>
                </div>
                <Header
                    heading='All Bars'
                    subHeading='Show Case of all uploaded gold and silver bars'
                />
                <section className="add-form">
                    <section className="form-section">
                        <h2>Gold/Silver Bars</h2>

                        {loading ? <Loader /> :
                            <>
                                {bars.length > 0 ?
                                    <div className="grid">

                                        {
                                            bars.map((item, id) => (
                                                <InventoryCard
                                                    key={id}
                                                    item={item}
                                                    isProduct={false}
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