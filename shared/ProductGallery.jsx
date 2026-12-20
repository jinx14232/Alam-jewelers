import { useState } from 'react';
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

export default function ProductGallery({ images = [], videoUrl = '', preview = false }) {

    if (!preview) {

        const [activeMedia, setActiveMedia] = useState({
            type: 'image',
            index: 0
        })
        const [index, setIndex] = useState(-1)

        const slides = images.map(img => ({
            src: img.image_url
        }))
        if (videoUrl) slides.push(videoUrl)

        if (!images.length) {
            return <p>No images available.</p>;
        }

        return (
            <>
                <div className="product-gallery">

                    <div className="gallery-primary">

                        {activeMedia.type === 'image' ? (
                            <button
                                type="button"
                                onClick={() => setIndex(activeMedia.index)}

                            >
                                <img
                                    src={images[activeMedia.index].image_url}
                                    alt="Product"
                                />
                                <span className="gallery-zoom-hint">
                                    Click to inspect
                                </span>
                            </button>
                        ) : (
                            <video
                                src={videoUrl}
                                controls
                                autoPlay
                                playsInline
                            />
                        )}

                    </div>

                    {(images.length > 1 || videoUrl) && (
                        <div className="gallery-more">

                            <p>Take a deeper look</p>

                            <div className="gallery-thumbnails">

                                {images.map((image, index) => (
                                    <div
                                        key={index}
                                        className={`gallery-thumbnail ${activeMedia.type === 'image' &&
                                            activeMedia.index === index ? 'active' : ''
                                            }`}
                                        onClick={() => setActiveMedia({
                                            type: 'image',
                                            index
                                        })}
                                    >
                                        <img
                                            src={image.image_url}
                                            alt={`Product view ${index + 1}`}
                                        />
                                    </div>
                                ))}

                                {
                                    videoUrl &&

                                    <div
                                        className={`gallery-thumbnail video-thumbnail ${activeMedia.type === 'video' ? 'active' : ''
                                            }`}
                                        onClick={() => setActiveMedia({
                                            type: 'video',
                                            index: 0
                                        })}
                                    >
                                        <video src={videoUrl} muted preload="metadata" />

                                        <span className="video-play-icon">
                                            ▶
                                        </span>
                                    </div>
                                }

                            </div>
                        </div>
                    )}
                </div>
                <Lightbox
                    open={index >= 0}
                    index={index}
                    close={() => setIndex(-1)}
                    slides={slides}
                    plugins={[Zoom]}
                />
            </>
        );
    }
    else {
        return (
            <div className="product-gallery">

                <div className="gallery-primary">

                    <button
                        type="button"

                    >
                        <img
                            src={images[0]?.image_url}
                            alt="Product"
                        />
                        <span className="gallery-zoom-hint">
                            Click to inspect
                        </span>
                    </button>

                </div>

                {(images.length > 1 || videoUrl != '') && (
                    <div className="gallery-more">

                        <p>Take a deeper look</p>

                        <div className="gallery-thumbnails">

                            {images.map((image, index) => (
                                <div
                                    key={index}
                                    className='gallery-thumbnail'

                                >
                                    <img
                                        src={image?.image_url}
                                        alt={`Product view ${index + 1}`}
                                    />
                                </div>
                            ))}

                            {
                                videoUrl &&

                                <div
                                    className='gallery-thumbnail video-thumbnail'
                                >
                                    <video src={videoUrl} muted preload="metadata" />

                                    <span className="video-play-icon">
                                        ▶
                                    </span>
                                </div>
                            }
                        </div>
                    </div>
                )}
            </div>

        );
    }
}
