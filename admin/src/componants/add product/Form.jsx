import BasicInfo from './BasicInfo.jsx'
import MaterialInfo from './MaterialInfo.jsx'
import ImageUpload from '../ImageUpload.jsx'
import Actions from '../Actions.jsx'
import PreviewProduct from './PreviewProduct.jsx'
import VideoUpload from '../VideoUpload.jsx'
import { apiFetch } from '../../../../shared/api.js'
import { useState, useEffect } from 'react'
import Loader from '../../../../shared/Loader.jsx'
import { toast } from '../../../../shared/notify.js'

export default function ({ metals }) {

    const [submitting, setSubmitting] = useState(false)

    // ------forms-------

    const [selectedMetals, setSelectedMetals] = useState([])

    const [basicInfo, setBasicInfo] = useState({
        name: '',
        code: '',
        description: '',
        gender: '',
        category_id: '',
    })

    const [metalInfo, setMetalInfo] = useState([])
    //initialize metal info with ids
    useEffect(() => {
        setMetalInfo(prev => {
            return selectedMetals.map(metal => {
                const existing = prev.find(
                    item => item.id === metal.id
                );

                return existing || {
                    id: metal.id,
                    name: metal.name,
                    details: [{ field: '', value: '' }]
                };
            });
        });
    }, [selectedMetals])

    const [images, setImages] = useState([])
    const [video, setVideo] = useState('')

    //------------------------------------------------

    //------------get categories-----------------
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

    //--------------------------
    //---------------preview--------------------

    const [previewImages, setPreviewImages] = useState([])
    const [previewVideo, setPreviewVideo] = useState('')


    const [showPreview, setShowPreview] = useState(false)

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
            const result = await apiFetch('/admin/addproduct',
                {
                    method: 'POST',
                    body: data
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
        })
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
                    selectedMetals={selectedMetals}
                    changeSelectedMetals={setSelectedMetals}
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
                    handlePreview={() => setShowPreview(prev => !prev)}
                />

                {showPreview &&
                    <PreviewProduct
                        basicInfo={basicInfo}
                        category={getCategoryNameFromId(basicInfo.category_id)}
                        metals={metalInfo}
                        images={previewImages}
                        video_url={previewVideo}
                    />
                }

            </form>
        </>
    )
}