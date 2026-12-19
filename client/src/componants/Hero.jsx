import { useEffect, useState } from "react"


function Hero() {

    const slides = [

        {
            image: '/main.png',
            title: 'Elegance in every detail',
            description: 'Discover pieces that stand out for their design and craftsmanship',
            button: 'View Collections',
            link: '/collection'
        },
        {
            image: '/bangles.jpeg',
            title: 'For You',
            description: 'Traditional designs in 21K and 22K gold',
            button: 'View Collections',
            link: '/collection?tab=women&category=bangles'
        },
        {
            image: '/bridal.png',
            title: 'Every Bride Deserves Her Moment',
            description: 'Find the perfect pieces to complement your most unforgettable day',
            button: 'Bridal',
            link: '/collection?tab=women&category=bridal'
        },
        {
            image: '/necklaces.jpeg',
            title: 'Elegance Around Your Neck',
            description: 'Refined designs that add grace to every occasion',
            button: 'Necklace',
            link: '/collection?tab=women&category=necklaces'
        },
        {
            image: '/featured.jpeg',
            title: 'Forever Loved',
            description: 'Life time flawless',
            button: 'Featured Items',
            link: '/#featured-items'
        },
        {
            image: '/diamond.png',
            title: 'Moments Made Eternal',
            description: 'Sophisticated, memorable and perfect for a diamond collection',
            button: 'Diamond',
            link: '/collection?tab=women&metal=diamond'
        },
        {
            image: '/goldBars.png',
            title: 'A timeless investment',
            description: 'Discover our collection of premium gold bars',
            button: 'Bars',
            link: '/bars'
        },
        {
            image: '/silverBars.jpeg',
            title: 'A timeless investment',
            description: 'Discover our collection of premium silver bars',
            button: 'Bars',
            link: '/bars?tab=silver'
        },
        {
            image: '/recents.jpeg',
            title: 'Fresh Perspectives',
            description: 'Explore the latest additions to our jewelry collection',
            button: 'New Arrival',
            link: '/#latest-uploads'
        },
        {
            image: '/stoneProducts.png',
            title: 'Made by nature, worn by you',
            description: 'Discover our collection of natural stone jewellery',
            button: 'Stones',
            link: "/collection?stones=only+stones"
        },
        {
            image: '/newBorn.jpeg',
            title: 'Little Ones',
            description: 'Welcome new ones',
            button: 'New Born',
            link: '/collection?tab=newBorn'
        },
        {
            image: '/rings.jpeg',
            title: 'A Symbol of Forever',
            description: 'Discover rings designed to celebrate life\'s meaningful moments',
            button: 'Explore Rings',
            link: '/collection?tab=women&category=rings'
        }

    ]

    const [activeSlide, setActiveSlide] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide()
        }, 5000)

        return () => clearInterval(interval)

    }, [])

    const slide = slides[activeSlide]

    function nextSlide() {
        setActiveSlide(prev => (prev + 1) % slides.length)
    }
    function prevSilide() {
        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
    }

    return (
        <section className="hero-section">

            <div className="prev slide-btn" onClick={prevSilide}>
                ‹
            </div>
            <div
                className="hero-img"
                style={{
                    backgroundImage: `url(${slide.image})`
                }}
            />
            <div className="next slide-btn" onClick={nextSlide}>
                ›
            </div>

            <div className="markers">
                {slides.map((_, i) => (
                    <div className={`marker ${activeSlide == i ? 'on' : ''} `} key={i}></div>
                ))}
            </div>

            <div className="container" key={activeSlide}>
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
                <a className="btn" href={slide.link}>
                    {slide.button}
                </a>
            </div>

        </section>
    )
}

export default Hero