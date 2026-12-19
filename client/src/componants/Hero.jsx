import { useEffect, useState } from "react"


function Hero() {

    const slides = [

        {
            image: '/hero.png',
            title: 'Elegance in every detail',
            description: 'Discover pieces that stand out for their design and craftsmanship',
            button: 'View Collections',
            link: '/collection'
        },
        {
            image: '/hero7.png',
            title: 'For You',
            description: 'Traditional designs in 21K and 22K gold',
            button: 'View Collections',
            link: '/collection'
        },
        {
            image: '/hero5.png',
            title: 'Every Bride Deserves Her Moment',
            description: 'Find the perfect pieces to complement your most unforgettable day',
            button: 'Bridal',
            link: '/collection?tab=women&category=bridal'
        },
        {
            image: '/hero8.png',
            title: 'Elegance Around Your Neck',
            description: 'Refined designs that add grace to every occasion',
            button: 'Necklace',
            link: '/collection?tab=women&category=necklaces'
        },
        {
            image: '/hero4.png',
            title: 'A timeless investment',
            description: 'Discover our collection of premium gold and silver bars',
            button: 'Bars',
            link: '/bars'
        },
        {
            image: '/hero9.png',
            title: 'Fresh Perspectives',
            description: 'Explore the latest additions to our jewelry collection',
            button: 'New Arrival',
            link: '#latest-uploads'
        },
        {
            image: '/hero2.png',
            title: 'Made by nature, worn by you',
            description: 'Discover our collection of natural stone jewellery',
            button: 'Stones',
            link: "/collection?stones=only+stones"
        },

        {
            image: '/hero3.png',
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