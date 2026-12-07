
import InventoryCard from './InventoryCard'
import Loader from '../../../shared/Loader'
import { ErrorState, EmptyState } from '../../../shared/StateMessages.jsx'

export default function Featured({ products, bars, onFeature, featureError, loading, refresh }) {
    console.log('feature bars: ', bars)
    return (
        <section className="add-form">
            <div className="form-section">
                <h2>Featured Products</h2>
                <div className="inventory">

                    {loading ?
                        <Loader variant='section' message='Loading Featured Products..' /> :

                        featureError ?
                            <ErrorState
                                message={featureError}
                                onRetry={refresh}
                            /> :

                            products.length <= 0 ?

                                <EmptyState
                                    title="No products found"
                                    message="There are currently no products available."
                                /> :

                                <div className="featured-grid">
                                    <>
                                        {
                                            products.map((item, id) => (
                                                <InventoryCard
                                                    key={id}
                                                    item={item}
                                                    isProduct={true}
                                                    handleDelete={null}
                                                    handleFeature={onFeature}
                                                    inFeature={true}
                                                />
                                            ))
                                        }{
                                            bars.map((item, id) => (
                                                <InventoryCard
                                                    key={id}
                                                    item={item}
                                                    isProduct={false}
                                                    handleDelete={null}
                                                    handleFeature={onFeature}
                                                    inFeature={true}
                                                />
                                            ))
                                        }
                                    </>
                                </div>
                    }
                </div>
            </div>
        </section>
    )
}