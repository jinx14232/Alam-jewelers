
import { NavLink } from 'react-router-dom'
import Header from './Header'
import react from 'react'
import Loader from '../../../shared/Loader'
import InventoryCard from './InventoryCard'
import { apiFetch } from '../../../shared/api'
import { toast, confirmAction } from '../../../shared/notify'
import { EmptyState, ErrorState } from '../../../shared/StateMessages'

export default function () {

    const [bars, setBars] = react.useState([])
    const [loading, setLoading] = react.useState(true)
    const [tracker, setTracker] = react.useState(0)

    const [deletingItems, setDeletingItems] = react.useState(false)
    const [featuring, setFeaturing] = react.useState(false)

    const [barError, setBarError] = react.useState(null)

    react.useEffect(() => {
        getBars()
    }, [tracker])

    async function handleDelete(item, _) {

        const confirmed = await confirmAction(
            'Delete Bar?',
            'This action cannot be undone.',
            'Yes, delete it'
        )

        if (!confirmed) return;

        setDeletingItems(true)
        try {

            const result = await apiFetch(`/admin/auth/bar/${item.id}`, {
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

    async function handleFeature(bar, _) {

        setFeaturing(true)
        bar = { ...bar, isFeatured: !bar.isFeatured }
        try {

            const result = await apiFetch(`/admin/auth/updateFeatureBar`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: bar.id,
                    isFeatured: bar.isFeatured
                }),
                credentials: 'include'
            })

            if (result.success) {
                toast(result.message)
                onFeature(bar)
            }
            else toast(result.message, 'warning')

        } catch (error) {

            console.log(error)
            toast(e.message, 'warning')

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
            {(deletingItems && <Loader variant='screen' message='Deleting Item...' />) || (featuring && <Loader variant='screen' message='Updating Feature Status' />)}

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

                        {loading ? <Loader variant='section' message='Loading Bars...' /> :
                            barError ?
                                <ErrorState
                                    message={barError}
                                    onRetry={getBars}
                                /> :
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
    async function getBars() {
        try {
            setLoading(true)
            setBarError(null)
            const result = await apiFetch(`/admin/auth/allBars`, { credentials: 'include' })
            setBars(result.data)

        } catch (e) {
            setBarError(e.message)
            toast(e.message, 'warning')
        } finally {
            setLoading(false)
        }
    }
}