import Loader from '../../../shared/Loader.jsx'
import DetailProductCard from './DetailProductCard.jsx'
import DetailBarCard from './DetailBarCard.jsx'
import { apiFetch } from '../../../shared/api.js'
import react from 'react'
import { EmptyState, ErrorState } from '../../../shared/StateMessages.jsx'
import { toast } from '../../../shared/notify.js'

export default function Featured() {

    const [recents, setRecents] = react.useState({})
    const [loading, setLoading] = react.useState(true)
    const [featError, setFeatError] = react.useState(null)

    react.useEffect(() => {
        gettInv()
    }, [])

    return (
        <>
            <section className="home-section" id='featured-items'>
                <h2>Forever Loved</h2>
                <div className="text">
                    <p>Look our Featured Collection</p>
                </div>

                {loading ? <Loader message='Loading Featured Collection...' /> :
                    featError ?
                        <ErrorState
                            message={featError}
                            onRetry={gettInv}
                        /> :
                        <div className="grid-wrap">
                            {
                                (recents.bars?.length == 0 && recents.products.length == 0) ?
                                    <EmptyState
                                        title='No Items Found!'
                                        message='No Featured Products found'
                                    /> :

                                    <div className="home-grid">
                                        {recents.products?.map((product, id) => (
                                            <DetailProductCard
                                                key={id}
                                                product={product}

                                            />
                                        ))}
                                        {recents.bars?.map((bar, id) => (
                                            <DetailBarCard
                                                key={id}
                                                bar={bar}
                                            />
                                        ))}

                                    </div>
                            }

                        </div>
                }

            </section>
        </>
    )
    async function gettInv() {

        try {
            setLoading(true)
            setFeatError(null)
            const result = await apiFetch('/client/featured')
            setRecents(result.data)
        } catch (error) {
            setFeatError(error.message, 'warning')
            toast(error.message)
        } finally {
            setLoading(false)
        }

    }
}