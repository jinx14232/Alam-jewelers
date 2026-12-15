import Loader from '../../../shared/Loader'
import DetailProductCard from './DetailProductCard'
import DetailBarCard from './DetailBarCard'
import { apiFetch } from '../../../shared/api'
import react from 'react'
import { EmptyState, ErrorState } from '../../../shared/StateMessages.jsx'
import { toast } from '../../../shared/notify'

export default function LatestUploads() {

    const [recents, setRecents] = react.useState({})
    const [loading, setLoading] = react.useState(true)
    const [recentError, setRecentError] = react.useState(null)

    react.useEffect(() => {
        gettInv()
    }, [])

    return (
        <>
            <section className="home-section" id='latest-uploads'>
                <h2>Latest Uploads</h2>
                {loading ? <Loader message='Loading Latest Uploads...' /> :
                    recentError ?
                        <ErrorState
                            message={recentError}
                            onRetry={gettInv}
                        /> :
                        <div className="grid-wrap">
                            {
                                (recents.bars?.length == 0 && recents.products.length == 0) ?
                                    <EmptyState
                                        title='No Recents uploads!'
                                        message='No items found'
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
            setRecentError(null)
            const result = await apiFetch('/client/home')
            setRecents(result.data)
        } catch (error) {
            setRecentError(error.message)
            toast(error.message, 'warning')
        } finally {
            setLoading(false)
        }

    }
}