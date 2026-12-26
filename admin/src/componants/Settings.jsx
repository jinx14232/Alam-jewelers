import { useState, useEffect } from "react"
import Header from "./Header"
import { toast } from '../../../shared/notify'
import { apiFetch } from '../../../shared/api'
import Loader from "../../../shared/Loader"
import { ErrorState } from "../../../shared/StateMessages"

export default function Settings() {

    const [form, setForm] = useState({
        business_name: '',
        contact_1: '',
        contact_2: '',
        contact_3: '',
        address: '',
        instagram_url: '',
        facebook_url: ''
    })
    const [loadingSettings, setLoadingSettings] = useState(true)
    const [error, setError] = useState('')
    const [updating, setUpdating] = useState(false)

    useEffect(() => {
        getSettings()
    }, [])

    async function handleChange(formData) {
        const submitted = Object.fromEntries(formData.entries())

        const changed = Object.fromEntries(
            Object.entries(submitted).filter(([key, value]) =>
                value !== String(form[key] ?? '')
            )
        )

        if (Object.keys(changed).length === 0) {
            return toast("Please change any information first!", "info")
        }

        try {
            setUpdating(true)
            const result = await apiFetch('/admin/auth/setSettings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    changed
                }),
                credentials: 'include'
            })
            if (result.success) {
                toast(result.message)
                setForm(prev => ({ ...prev, ...changed }))
            } else
                toast(result.message, 'warning')

        } catch (error) {
            toast(error.message, 'warning')
            console.log(error)
        } finally {
            setUpdating(false)
        }
    }

    return (
        <>
            {updating && <Loader variant="screen" message="Updating Settings..." />}
            <div className="admin-page">
                <Header
                    heading='Business Settings'
                    subHeading='Setup your business'
                />
                <form className="add-form" action={handleChange} >

                    <section className="form-section">
                        <h2>Current Settings</h2>
                        {
                            loadingSettings ? <Loader message="Loading Settings..." />
                                : error ? <ErrorState message={error} onRetry={getSettings} />
                                    :
                                    <section className="form-grid">
                                        <div className="form-field">

                                            <label htmlFor="business_name">
                                                Business Name
                                            </label>
                                            <input
                                                id="business_name"
                                                name="business_name"
                                                type="text"
                                                placeholder="Alam Jewelers"
                                                defaultValue={form.business_name}
                                            />

                                        </div>
                                        <div className="form-field">

                                            <label htmlFor="contact_1">
                                                Conatct 1
                                            </label>
                                            <input
                                                id="contact_1"
                                                name="contact_1"
                                                type="text"
                                                placeholder="0323909489"
                                                defaultValue={form.contact_1}
                                            />

                                        </div>
                                        <div className="form-field">

                                            <label htmlFor="contact_2">
                                                Conatct 2
                                            </label>
                                            <input
                                                id="contact_2"
                                                name="contact_2"
                                                type="text"
                                                placeholder="0323909489"
                                                defaultValue={form.contact_2}
                                            />

                                        </div>
                                        <div className="form-field">

                                            <label htmlFor="contact_3">
                                                Conatct 3
                                            </label>
                                            <input
                                                id="contact_3"
                                                name="contact_3"
                                                type="text"
                                                placeholder="0323909489"
                                                defaultValue={form.contact_3}
                                            />

                                        </div>

                                        <div className="form-field">

                                            <label htmlFor="address">
                                                Address
                                            </label>
                                            <textarea
                                                id="address"
                                                name="address"
                                                placeholder="shop block city"
                                                defaultValue={form.address}
                                                maxLength={100}
                                                rows={3}
                                            />
                                        </div>

                                        <div className="form-field">

                                            <label htmlFor="instagram_url">
                                                Instagram
                                            </label>
                                            <input
                                                id="instagram_url"
                                                name="instagram_url"
                                                type="text"
                                                placeholder="Instagram Url"
                                                defaultValue={form.instagram_url}
                                            />

                                        </div>
                                        <div className="form-field">

                                            <label htmlFor="facebook_url">
                                                Facebook
                                            </label>
                                            <input
                                                id="facebook_url"
                                                name="facebook_url"
                                                type="text"
                                                placeholder="Facebook Url"
                                                defaultValue={form.facebook_url}
                                            />

                                        </div>
                                    </section>
                        }
                        <button className="btn filled" type="submit" style={{ marginTop: '20px' }} >Change Settings</button>
                    </section>
                </form>
            </div>
        </>
    )
    async function getSettings() {
        try {
            setLoadingSettings(true)
            setError(null)

            const result = await apiFetch(
                `/businessSettings`
            )
            setForm(prev => ({ ...prev, ...result.data }))

        } catch (error) {
            setError(error.message)
            toast(error.message, 'warning')
        }
        finally {
            setLoadingSettings(false)
        }
    }
}