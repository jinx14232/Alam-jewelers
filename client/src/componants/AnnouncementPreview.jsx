import { NavLink } from "react-router-dom"
import Loader from "../../../shared/Loader"
import { ErrorState, EmptyState } from "../../../shared/StateMessages"
import { useState, useEffect } from "react"
import { apiFetch } from "../../../shared/api"
export default function AnnouncementPreview() {

    const [posters, setPosters] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        getPosters()
    }, [])

    return (
        <section className="home-section">
            <h2>Announcements</h2>
            <div className="posters-wrap">
                {
                    loading
                        ? <Loader message="Loading Announcements..." />
                        : error
                            ? <ErrorState message={error} onRetry={getPosters} />
                            : posters.length == 0
                                ? <EmptyState title='No Announcements!' message='No posters available' /> :
                                <section className={`announcement-grid count-${posters.length}`}>
                                    {posters.map((item, i) => (
                                        <NavLink to={`/announcements?index=${i}`} key={item.id} className='poster'>
                                            <img src={item.image} alt="Announcement" />
                                            <p>{item.date}</p>
                                        </NavLink>
                                    ))}
                                </section>
                }
                {
                    posters.length >= 3 &&
                    <NavLink to="/announcements" className="view-all">
                        View All Announcements
                    </NavLink>}
            </div>
        </section>
    )

    async function getPosters() {
        try {
            setLoading(true)
            setError('')

            const result = await apiFetch('/client/announcements/?limit=3')
            setPosters(result.data)

        } catch (error) {
            setError(error.message)

        } finally { setLoading(false) }
    }
}