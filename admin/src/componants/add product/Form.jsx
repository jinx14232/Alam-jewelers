import BasicInfo from './BasicInfo.jsx'
import MaterialInfo from './MaterialInfo.jsx'
import ImageUpload from '../ImageUpload.jsx'
import Actions from '../Actions.jsx'
import PreviewProduct from './PreviewProduct.jsx'
import VideoUpload from '../VideoUpload.jsx'
import { apiFetch } from '../../../../shared/api.js'
import { useState, useEffect, useRef } from 'react'
import Loader from '../../../../shared/Loader.jsx'
import { toast } from '../../../../shared/notify.js'
import StoneInfo from './StoneInfo.jsx'

export default function ({ metals, loadingMetals, metalError, getMetals }) {

    const [submitting, setSubmitting] = useState(false)
    const previewRef = useRef(null)

    // ------forms-------
    const [selectedMetals, setSelectedMetals] = useState([])

    const [basicInfo, setBasicInfo] = useState({
        name: '',
        code: '',
        description: '',
        gender: '',
        category_id: '',
        availability: 'in_stock'
    })

    const [hasStones, setHasStones] = useState(false)
    const [stoneInfo, setStoneInfo] = useState([])

    const [metalInfo, setMetalInfo] = useState([])
    const [images, setImages] = useState([])
    const [video, setVideo] = useState('')

    const [showPreview, setShowPreview] = useState(false)

    //------------use effetcts-----------------

    //initialize metal info with ids
    useEffect(() => {
        setMetalInfo(prev => {
            return selectedMetals.map(metal => {
                const existing = prev.find(
                    item => item.id === metal.id
                )

                return existing || {
                    id: metal.id,
                    name: metal.name,
                    details: [{ field: '', value: '' }]
                }
            });
        });
    }, [selectedMetals])

    useEffect(() => {
        setStoneInfo(prev => {
            if (!hasStones) return []
            return [{
                name: '',
                carat: ''
            }]

        })
    }, [hasStones])

    const [categoriesGroup, setCategories] = useState({})

    useEffect(() => {

        async function getCategories() {
            try {

                const categoriesData = await apiFetch('/rawCategories', {
                    method: 'GET',
                })

                const _categories = Object.groupBy(
                    categoriesData.data,
                    data => data.audience
                )

                setCategories(_categories)

            } catch (e) {
                toast(e.message, 'warning')

            }
        }
        getCategories()

    }, [])

    useEffect(() => {
        if (showPreview && previewRef.current) {
            previewRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        }
    }, [showPreview])

    //---------------preview images videos--------------------

    const [previewImages, setPreviewImages] = useState([])
    const [previewVideo, setPreviewVideo] = useState('') //only url

    function createProductData() {
        const data = new FormData()

        Object.entries(basicInfo).forEach(([key, value]) => {
            data.append(key, value)
        })
        data.append('metalInfo', JSON.stringify(metalInfo));
        images.forEach(image => {
            data.append('images', image)
        })

        if (video)
            data.append('video', video)

        data.append('stoneInfo', JSON.stringify(stoneInfo))

        return data
    }

    //---------------------------
    async function handleSubmit(e) {
        e.preventDefault()
        setShowPreview(false)

        setSubmitting(true)

        if (images.length === 0) {
            setSubmitting(false)
            toast('Please select at least one product image.', 'warning')
            return
        }

        const data = createProductData()

        try {
            const result = await apiFetch('/admin/auth/addproduct',
                {
                    method: 'POST',
                    body: data,
                    credentials: 'include'
                }
            )
            toast(result.message, !result.success && 'warning')

            if (result.success) {
                handleCancel()
            }

        } catch (e) {
            toast(e.message, 'warning')
        } finally {
            setSubmitting(false)
        }
    }

    function handleCancel() {
        setBasicInfo({
            name: '',
            code: '',
            description: '',
            gender: '',
            category_id: '',
            availability: 'in_stock'
        })
        setHasStones(false)
        setStoneInfo([])
        setMetalInfo([])
        setImages([])
        setVideo(null)
        setSelectedMetals([])
    }

    //for preview
    function getCategoryNameFromId(id) {
        return categoriesGroup[basicInfo.gender]?.find(cV => cV.id == id)?.name || '';
    }

    return (
        <>
            {submitting && <Loader variant='screen' message='Adding Item...' />}

            <form className="add-form" onSubmit={handleSubmit}>

                <BasicInfo
                    form={basicInfo}
                    setForm={setBasicInfo}
                    categoriesGroup={categoriesGroup}
                />

                <MaterialInfo
                    form={metalInfo}
                    setForm={setMetalInfo}
                    metals={metals}
                    loadingMetals={loadingMetals}
                    metalError={metalError}
                    getMetals={getMetals}
                    selectedMetals={selectedMetals}
                    changeSelectedMetals={setSelectedMetals}
                />

                <StoneInfo
                    form={stoneInfo}
                    setForm={setStoneInfo}
                    hasStones={hasStones}
                    setHasStones={setHasStones}
                />

                <ImageUpload
                    heading="Product Images"
                    maxUploads={5}
                    images={images}
                    onImagesChange={setImages}
                    previewImages={previewImages}
                    setPreviewImages={setPreviewImages}
                />
                <VideoUpload
                    heading="Product Video"
                    video={video}
                    onVideoChange={setVideo}
                    previewVideo={previewVideo}
                    setPreviewVideo={setPreviewVideo}
                />

                <Actions
                    handleCancel={handleCancel}
                    handlePreview={() => setShowPreview(prev => !prev)
                    }
                />

                {showPreview &&
                    <PreviewProduct
                        ref={previewRef}
                        basicInfo={basicInfo}
                        category={getCategoryNameFromId(basicInfo.category_id)}
                        metals={metalInfo}
                        stoneInfo={stoneInfo}
                        images={previewImages}
                        video_url={previewVideo}
                    />
                }

            </form>
        </>
    )
}