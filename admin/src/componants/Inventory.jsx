
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import InventoryCard from './InventoryCard'
import Loader from '../../../shared/Loader'
import { apiFetch } from '../../../shared/api'
import { toast, confirmAction } from '../../../shared/notify'
import { EmptyState, ErrorState } from '../../../shared/StateMessages.jsx';

function Inventory({ products, bars, invError, refresh, loadingItems, setInvTracker, onFeature, setFeatureItems, handleAvailability }) {

    const [activeTab, setActiveTab] = useState('products');
    const items = activeTab === 'products' ? products : bars;

    const [deletingItems, setDeletingItems] = useState(false)

    async function handleDelete(item, isProduct) {

        const confirmed = await confirmAction(
            'Delete Item?',
            'This action cannot be undone.',
            'Yes, delete it'
        )
        if (!confirmed) return

        try {
            setDeletingItems(true)

            const result = await apiFetch(`/admin/auth/${isProduct ? 'product' : 'bar'}/${item.id}`, {
                method: 'DELETE',
                credentials: 'include'
            })

            if (result.success) {
                toast(result.message)
                //filtering existing featured items, because items will not change otherwise
                if (item.isFeatured)
                    setFeatureItems(item.id, isProduct)

                //refetch the items
                setInvTracker(prev => prev + 1)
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

    return (
        <>

            {deletingItems && <Loader variant='screen' message='Deleting Item...' />}

            <section className="add-form">

                <div className="form-section">
                    <h2>Inventory</h2>

                    <div className="metal-select">
                        <button
                            className={activeTab === 'products' ? 'filled btn' : 'simple btn'}
                            onClick={() => setActiveTab('products')}
                        >
                            Jewelry
                        </button>
                        <button
                            className={activeTab === 'bars' ? 'filled btn' : 'simple btn'}
                            onClick={() => setActiveTab('bars')}
                        >
                            Bars
                        </button>
                    </div>

                    <div className="inventory">
                        <h2>Recent Uploads</h2>

                        {loadingItems ? <Loader variant='section' message='Loading Recent Uploads' /> :

                            invError ?
                                <ErrorState
                                    message={invError}
                                    onRetry={refresh}
                                /> :

                                items.length <= 0 ?

                                    <EmptyState
                                        title="No products found"
                                        message="There are currently no products available."
                                    /> :

                                    <>
                                        <div className="grid">

                                            {
                                                items.slice(0, 5).map((item, id) => (
                                                    <InventoryCard
                                                        key={id}
                                                        item={item}
                                                        isProduct={activeTab == 'products'}
                                                        handleDelete={handleDelete}
                                                        handleFeature={onFeature}
                                                        onAvailabilityChange={(value) =>
                                                            handleAvailability(item.id, value, activeTab == 'products')
                                                        }
                                                    />
                                                ))
                                            }
                                        </div>

                                        <NavLink className='btn filled view-all' to={`/admin/inventory/${activeTab}`}>
                                            View all {activeTab}
                                        </NavLink>
                                    </>
                        }
                    </div>
                </div>
            </section>
        </>
    )
}

export default Inventory
