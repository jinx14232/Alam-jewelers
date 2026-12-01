import Loader from '../../../shared/Loader'
import DetailProductCard from './DetailProductCard'
import DetailBarCard from './DetailBarCard'
import { apiFetch } from '../../../shared/api'
import react from 'react'


export default function LatestUploads() {

    const [recents, setRecents] = react.useState({})
    const [loading, setLoading] = react.useState(true)

    react.useEffect(() => {
        async function gettInv() {

            try {

                const result = await apiFetch('/client/home')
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
                <h2>Latest Uploads</h2>
                {loading ? <Loader message='Loading Latest Uploads...' /> :
                    <div className="grid-wrap">
                        {
                            (recents.bars?.length == 0 &&
                                recents.products.length == 0) ? <p>No recents upload</p> :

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