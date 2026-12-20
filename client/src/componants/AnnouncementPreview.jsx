import { NavLink } from "react-router-dom"
export default function AnnouncementPreview() {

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
        }
    ]

    return (
        <section className="home-section">
            <h2>Announcements</h2>
            <section className="announcement-grid">

                {announcements.map((item, i) => (
                    i < 3 &&
                    <NavLink to={`/announcements?index=${i}`} key={item.id} className={`poster ${i == 0 ? 'poster-large' : i == 1 ? 'poster-top' : i == 2 ? 'poster-bottom' : ''}`}>
                        <img src={item.image} alt="Announcement" />
                        <p>{item.date}</p>
                    </NavLink>
                ))}

                <NavLink to="/announcements" className="view-all">
                    View All Announcements
                </NavLink>
            </section>
        </section>
    )
}