import './details.css'
import BreadCrumbs from './BreadCrumbs.jsx';
import ProductGallery from './ProductGallery.jsx';
import BarInfo from './BarInfo.jsx';
import Loader from './Loader.jsx';
import { ErrorState } from './StateMessages.jsx'

export default function ProductDetails({
    ref,
    loading,
    breadCrumbs,
    bar,
    error,
    refresh,
    preview = false
}) {
    return (
        <>
            <section ref={ref} className={`${preview ? 'preview-details' : 'product-details'}`}>

                <BreadCrumbs
                    breadCrumbs={breadCrumbs}
                />

                <div className="product-layout">

                    {loading ? <Loader variant='screen' message='Loading Bar Data...' /> :
                        error ?
                            <ErrorState
                                message={error}
                                onRetry={refresh}
                            /> :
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

