import Header from "./Header"
import ImageUpload from "./ImageUpload"
import { useState, useEffect } from "react"
import { toast, confirmAction } from "../../../shared/notify"
import Loader from "../../../shared/Loader"
import { apiFetch } from "../../../shared/api.js"
import { ErrorState, EmptyState } from "../../../shared/StateMessages.jsx"

export default function Announcements() {

    const [images, setImages] = useState([])
    const [previewImages, setPreviewImages] = useState([])

    const [posters, setPosters] = useState([])

    const [adding, setAdding] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const [loadingPos, setLoadingPos] = useState(true)
    const [error, setError] = useState('')
    const [refreshCount, setCount] = useState(0)

    useEffect(() => {
        getPosters()
    }, [refreshCount])

    async function deletePoster(data) {

        const confirmed = await confirmAction(
            'Delete Announcement?',
            'This action cannot be undone.',
            'Yes, delete it'
        )
        if (!confirmed) return


        try {
            setDeleting(true)
            const result = await apiFetch(`/admin/auth/poster`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data),
                credentials: 'include'
            })

            if (result.success) {
                toast(result.message)
                setCount(prev => prev + 1)
            } else
                toast(result.message, 'warning')

        } catch (error) {
            console.log(error)
            toast(error.message, 'warning')
        }
        finally {
            setDeleting(false)
        }

    }

    async function handleSubmit(e) {
        e.preventDefault()

        if (images.length === 0) {
            toast('Please select one poster image.', 'warning')
            return
        }

        const data = new FormData()
        data.append('image', images[0])
        console.log(...data)

        try {
            setAdding(true)
            const result = await apiFetch('/admin/auth/makeAnnouncement',
                {
                    method: 'POST',
                    body: data,
                    credentials: 'include'
                }
            )

            if (result.success) {
                handleCancel()
                toast(result.message)
                setCount(prev => prev + 1)
            } else toast(result.message, 'warning')

        } catch (e) {
            console.log('error sending product')
            toast(e.message, 'warning')
        } finally {
            setAdding(false)
        }
    }

    function handleCancel() {
        setImages([])
    }

    return (
        <>
            {adding && <Loader variant="screen" message="Making Announcement..." />}
            {deleting && <Loader variant="screen" message="Deleting Announcement..." />}

            <div className="admin-page">
                <Header
                    heading='Announcements'
                    subHeading='Manage promotional posters and shop announcements'
                />

                <form className="add-form" onSubmit={handleSubmit} >
                    <ImageUpload
                        heading="Announcement Poster"
                        maxUploads={1}
                        images={images}
                        onImagesChange={setImages}
                        previewImages={previewImages}
                        setPreviewImages={setPreviewImages}
                    />
                    <p style={{ marginTop: '20px' }}>Kindly upload posters of standerd sizes!</p>
                    <button disabled={images.length == 0} className="btn filled" type="submit" style={{ marginTop: '20px' }} >Upload</button>

                </form>

                <section className="add-form">
                    <section className="form-section">
                        <h2>Active Announcements</h2>
                        {loadingPos ? <Loader variant='section' message='Loading Announcements...' /> :
                            error ?
                                <ErrorState
                                    message={error}
                                    onRetry={getPosters}
                                /> :
                                <>
                                    {
                                        posters.length == 0 ?

                                            <EmptyState
                                                title='No Announcements!'
                                                message="You have made no announcements so far"
                                            /> :
                                            <div className="announcements-list">
                                                {posters.map((item, i) => (
                                                    <article className="announcement-card" key={item.id}>
                                                        <img src={item.image_url} alt="Announcement" />
                                                        <div className="poster-actions">
                                                            <button className="delete-pos" onClick={() => deletePoster({ public_id: item.public_id, id: item.id })} >Delete</button>
                                                            <p>{new Date(item.created_at).toLocaleDateString('en-PK', {
                                                                day: '2-digit',
                                                                month: 'long',
                                                                year: 'numeric'
                                                            })}</p>
                                                        </div>
                                                    </article>

                                                ))}
                                            </div>
                                    }
                                </>
                        }
                    </section>
                </section>

            </div>
        </>
    )
    async function getPosters() {
        try {
            setLoadingPos(true)
            setError('')
            const result = await apiFetch(
                `/admin/auth/announcements`,
                {
                    method: 'GET',
                    credentials: 'include'
                }
            )
            console.log(result)
            setPosters(result.data)
        } catch (error) {
            setError(error.message)
            toast(error.message, 'warning')
        } finally {
            setLoadingPos(false)
        }
    }
}