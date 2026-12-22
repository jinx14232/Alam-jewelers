import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiFetch } from '../../../shared/api.js'
import Loader from "../../../shared/Loader.jsx";
import { EmptyState, ErrorState } from "../../../shared/StateMessages.jsx";
import { formatDate } from "../../../shared/untilities.js";

export default function Announcements() {

    const [searchParams, setSearchParams] = useSearchParams();
    const [posters, setPosters] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        getPosters()
    }, [])

    const index = Number(searchParams.get('index') ?? -1)

    function setIndex(index) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev)
            if (index == -1)
                params.delete('index')
            else
                params.set('index', index)

            return params
        })
    }
    const slides = posters.map(item => ({
        src: item.image
    }))

    return (
        <>
            <section className="announcements">
                <div className="text">
                    <h2>Updates</h2>
                    <p>Discover our latest announcements, exclusive offers and special moments</p>
                </div>
                <div className="posters-wrap">
                    {
                        loading
                            ? <Loader message="Loading Announcements..." />
                            : error
                                ? <ErrorState message={error} onRetry={getPosters} />
                                : posters.length == 0
                                    ? <EmptyState title='No Announcements!' message='No posters available' />
                                    : <div className="announcements-list">
                                        {posters.map((item, i) => (
                                            <article className="announcement-card" key={item.id}>
                                                <img src={item.image} alt="Announcement" onClick={() => setIndex(i)} />
                                                <p>{formatDate(item.date)}</p>
                                            </article>

                                        ))}
                                    </div>
                    }
                </div>
            </section>
            <Lightbox
                open={index >= 0}
                index={index}
                close={() => setIndex(-1)}
                slides={slides}
                plugins={[Zoom]}
            />
        </>

    )

    async function getPosters() {
        try {
            setLoading(true)
            setError('')

            const result = await apiFetch('/client/announcements')
            setPosters(result.data)

        } catch (error) {
            setError(error.message)

        } finally { setLoading(false) }
    }
}