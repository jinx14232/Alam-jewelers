import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { useSearchParams } from "react-router-dom";

export default function Announcements() {

    const [searchParams, setSearchParams] = useSearchParams();

    const announcements = [
        {
            id: 1,
            image: "/poster1.jpeg",
            date: "December 18, 2026"
        },
        {
            id: 2,
            image: "/poster2.jpeg",
            date: "December 12, 2026"
        },
        {
            id: 3,
            image: "/poster1.jpeg",
            date: "December 18, 2026"
        },
        {
            id: 4,
            image: "/poster2.jpeg",
            date: "December 12, 2026"
        },
        {
            id: 5,
            image: "/poster1.jpeg",
            date: "December 18, 2026"
        },
        {
            id: 6,
            image: "/poster2.jpeg",
            date: "December 12, 2026"
        },
        {
            id: 7,
            image: "/poster1.jpeg",
            date: "December 18, 2026"
        },
        {
            id: 8,
            image: "/poster2.jpeg",
            date: "December 12, 2026"
        }
    ]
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
    const slides = announcements.map(item => ({
        src: item.image
    }))

    return (
        <>
            <section className="announcements">
                <div className="text">
                    <h2>Updates</h2>
                    <p>Discover our latest announcements, exclusive offers and special moments</p>
                </div>
                <div className="announcements-list">
                    {announcements.map((item, i) => (
                        <article className="announcement-card" key={item.id}>
                            <img src={item.image} alt="Announcement" onClick={() => setIndex(i)} />
                            <p>{item.date}</p>
                        </article>

                    ))}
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
}