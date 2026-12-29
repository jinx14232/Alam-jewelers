import Header from "./Header"
import { useState, useRef, useEffect } from "react"
import ImageUpload from "./ImageUpload"
import Actions from "./Actions"
import Loader from "../../../shared/Loader"
import { apiFetch } from '../../../shared/api'
import PreviewBar from "./PreviewBar"
import { toast } from "../../../shared/notify"

export default function () {

    const [selectedMetal, setSelectedMetal] = useState('gold')
    const [images, setImages] = useState([])
    const [previewImages, setPreviewImages] = useState([])
    const [showPreview, setShowPreview] = useState(false)
    const [loading, setLoading] = useState(false)

    const previewRef = useRef(null)

    useEffect(() => {
        if (showPreview && previewRef.current) {
            previewRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        }
    }, [showPreview])

    const [form, setForm] = useState({
        weight: '',
        weight_unit: 'grams',
        brand: 'ARY',
        fineness: '9000.9',
        code: '',
        karat: selectedMetal == 'gold' ? 24 : 0,
        availability: 'in_stock'
    })

    function handleChange(e) {
        const { name, value } = e.target

        setForm(prev => ({
            ...prev,
            [name]: value
        }))
    }
    function handleCancel() {
        setForm({
            weight: '',
            weight_unit: 'grams',
            brand: 'ARY',
            fineness: '9000.9',
            code: '',
            karat: selectedMetal == 'gold' ? 24 : 0,
            availability: 'in_stock'
        })
        setSelectedMetal('gold')
        setImages([])
        setPreviewImages([])
        setShowPreview(false)
    }
    async function handleSubmit(e) {

        e.preventDefault()
        setShowPreview(false)
        setLoading(true)

        if (images.length === 0) {
            setLoading(false)
            toast('Please select one Bar image.', 'warning')
            return
        }

        const data = new FormData()
        data.append('metal', selectedMetal)
        Object.entries(form).forEach(([key, value]) => {
            data.append(key, value)
        })
        data.append('image', images[0])

        try {
            const result = await apiFetch('/admin/auth/addbar',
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
            console.log('error sending product')
            toast(e.message, 'warning')
        } finally {
            setLoading(false)
        }
        handleCancel()

    }
    return (
        <>
            {loading && <Loader variant="screen" message="Adding Bar..." />}
            <div className="admin-page">
                <Header
                    heading='Add New Bar'
                    subHeading='Add a new bar to your jewelry collection.'
                />

                <form className="add-form bar-form" onSubmit={handleSubmit}>

                    <div className="metal-select">
                        <button className={`btn ${selectedMetal == 'gold' ? "filled" : 'simple'}`} onClick={(e) => { e.preventDefault(); setSelectedMetal('gold') }}>Gold</button>
                        <button className={`btn ${selectedMetal == 'silver' ? "filled" : 'simple'}`} onClick={(e) => { e.preventDefault(); setSelectedMetal('silver') }}>Silver</button>
                    </div>

                    <section className="form-section">
                        <h2>Basic Information</h2>

                        <div className="form-field">

                            <label htmlFor="code">
                                Bar Code <span className="required">*</span>
                            </label>

                            <input
                                id="code"
                                name="code"
                                type="text"
                                onChange={handleChange}
                                value={form.code}
                                placeholder="e.g. AJ101"
                                required
                            />
                        </div>
                        {selectedMetal == 'gold' &&
                            <div className="form-field">

                                <label htmlFor="karat">
                                    Karat <span className="required">*</span>
                                </label>
                                <select
                                    id="karat"
                                    name="karat"
                                    value={form.karat}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="24">24k</option>
                                    <option value="22">22k</option>

                                </select>

                            </div>
                        }
                        <div className="form-field">

                            <label htmlFor="fineness">
                                Fineness <span className="required">*</span>
                            </label>
                            <select
                                id="fineness"
                                name="fineness"
                                value={form.fineness}
                                onChange={handleChange}
                                required
                            >
                                <option value="9000.9">9000.9</option>
                                <option value="9000.0">9000.0</option>

                            </select>

                        </div>
                        <div className="form-field">

                            <label htmlFor="weight">
                                Bar Weight <span className="required">*</span>
                            </label>

                            <input
                                id="weight"
                                name="weight"
                                type="number"
                                min={0}
                                onChange={handleChange}
                                value={form.weight}
                                placeholder="e.g. 2.4"
                                required
                            />
                        </div>

                        <div className="form-field">

                            <label htmlFor="unit">
                                Bar Weight Unit <span className="required">*</span>
                            </label>
                            <select
                                id="unit"
                                name="weight_unit"
                                onChange={handleChange}
                                value={form.weight_unit}
                                required
                            >
                                <option value="grams">Grams</option>
                                <option value="tola">Tola</option>

                            </select>

                        </div>
                        <div className="form-field">

                            <label htmlFor="brand">
                                Bar Brand <span className="required">*</span>
                            </label>
                            <select
                                id="brand"
                                name="brand"
                                onChange={handleChange}
                                value={form.brand}
                            >
                                <option value="ARY">ARY</option>
                                <option value="Valcambi">Valcambi</option>
                                <option value="PSL">PSL</option>

                            </select>

                        </div>
                        <div className="form-field">

                            <label htmlFor="availability">
                                Availability <span className="required">*</span>
                            </label>
                            <select
                                id="availability"
                                name="availability"
                                value={form.availability}
                                onChange={handleChange}
                                required
                            >
                                <option value="in_stock">In Stoke</option>
                                <option value="out_of_stock">Out Of Stock</option>
                            </select>

                        </div>

                    </section>

                    <ImageUpload
                        heading="Bar Image"
                        maxUploads={1}
                        images={images}
                        onImagesChange={setImages}
                        previewImages={previewImages}
                        setPreviewImages={setPreviewImages}
                    />

                    <Actions
                        handleCancel={() => handleCancel()}
                        handlePreview={() => setShowPreview(prev => !prev)}
                    />

                    {showPreview &&
                        <PreviewBar
                            ref={previewRef}
                            form={form}
                            metal={selectedMetal}
                            images={previewImages}
                        />
                    }

                </form>
            </div>
        </>
    )
}