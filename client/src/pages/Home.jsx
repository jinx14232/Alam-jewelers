import { NavLink } from 'react-router-dom'
import Hero from '../componants/Hero'
import Poster from '../componants/Poster'
import ShopDisplay from '../componants/ShopDisplay'
import LatestUploads from '../componants/LatestUploads'
import Featured from '../componants/Featured'
import AnnouncementPreview from '../componants/AnnouncementPreview'
export default function () {

    return (
        <>
            <Hero />
            <section className="home">

                <LatestUploads />

                <ShopDisplay />

                <Featured />

                <Poster
                    heading="Beauty in Every Detail"
                    para="Discover exquisite jewelry featuring carefully selected stones and intricate craftsmanship"
                    button="Stone Jewelry"
                    link="/collection?stones=all+stones"
                    video="/video3.mp4"
                />

                <AnnouncementPreview />

                <Poster
                    heading="Elegance, Curated for You"
                    para="Explore our distinguished selection of jewelry, where timeless designs meet exceptional craftsmanship"
                    button="Explore"
                    link="/collection"
                    video="/video.mp4"
                />

                <section className="home-section">
                    <h2>Find Your Perfect Piece</h2>
                    <div className="text">
                        <p>From timeless rings to elegant necklaces, discover jewelry for every occasion and every generation.</p>
                    </div>
                    <div className="wrap">
                        <div className="box">
                            <NavLink to='/collection?tab=men'>
                                Men
                            </NavLink>
                            <img src="/men.jpeg" alt="image" />

                        </div>
                        <div className="box">
                            <NavLink to='/collection?tab=women'>
                                Women
                            </NavLink>
                            <img src="/women.jpeg" alt="image" />

                        </div>
                        <div className="box">
                            <NavLink to='/collection?tab=newBorn'>
                                New Born
                            </NavLink>
                            <img src="/baby.jpeg" alt="image" />
                        </div>
                    </div>

                </section>

                <Poster
                    heading="Gold & Silver Bars"
                    para="A collection of precious metals, selected for their purity and quality."
                    button="Bars"
                    link="/bars"
                    video="/video2.mp4"
                />

            </section>
        </>
    )
}