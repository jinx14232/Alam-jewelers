import Loader from '../../../shared/Loader'
import DetailProductCard from './DetailProductCard'
import DetailBarCard from './DetailBarCard'
import { apiFetch } from '../../../shared/api'
import react from 'react'


export default function Featured() {

    const [recents, setRecents] = react.useState({})
    const [loading, setLoading] = react.useState(true)

    react.useEffect(() => {
        async function gettInv() {

            try {

                const result = await apiFetch('/client/featured')
                setRecents(result.data)

            } catch (error) {
                console.error(error)
                alert(error.message)
            } finally {
                setLoading(false)
            }

        }
        gettInv()
    }, [])

    console.log('recents ', recents)

    return (
        <>
            <section className="home-section">
                <h2>Forever Loved</h2>
                <div className="text">
                    <p>Look our Featured Collection</p>
                </div>

                {loading ? <Loader message='Loading Featured Collection...' /> :
                    <div className="grid-wrap">
                        {
                            (recents.bars?.length == 0 &&
                                recents.products.length == 0) ? <p>No Featured Products found</p> :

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
}