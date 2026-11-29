import './details.css'
import BreadCrumbs from './BreadCrumbs.jsx';
import ProductGallery from './ProductGallery.jsx';
import BarInfo from './BarInfo.jsx';
import Loader from '../client/src/componants/Loader.jsx';
export default function ProductDetails({
    loading,
    breadCrumbs,
    bar,
    preview = false
}) {
    return (
        <>
            <section className={`${preview ? 'preview-details' : 'product-details'}`}>

                <BreadCrumbs
                    breadCrumbs={breadCrumbs}
                />

                <div className="product-layout">

                    {loading ? <Loader /> :
                        <>
                            <ProductGallery
                                images={[{ image_url: preview ? bar.images[0]?.image_url : bar.image_url }]}
                                videoUrl=''
                                preview={preview}
                            />

                            <BarInfo
                                bar={bar}
                                preview={preview}
                            />
                        </>
                    }

                </div>

            </section>
        </>
    )
}

