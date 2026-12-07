
import { useState, useEffect } from 'react'
import Header from '../Header.jsx'
import Form from './Form.jsx'
import { apiFetch } from '../../../../shared/api.js'
import { toast } from '../../../../shared/notify.js'

export default function AddProduct() {


    const [metals, setMetals] = useState([])
    const [loadingMetals, setLoadingMetals] = useState(true)
    const [metalError, setMetalError] = useState(null)

    useEffect(() => {
        getMetals()
    }, [])

    async function getMetals() {
        try {
            setLoadingMetals(true)
            setMetalError(null)
            const data = await apiFetch('/metals')
            setMetals(data.data)
        }
        catch (e) {
            setLoadingMetals(e.message)
            toast(e.message, 'warning')
        }
        finally {
            setLoadingMetals(false)
        }
    }


    return (
        <>
            <div className="admin-page">
                <Header
                    heading='Add New Product'
                    subHeading='Add a new piece to your jewelry collection.'
                />
                <Form
                    metals={metals}
                    loadingMetals={loadingMetals}
                    metalError={metalError}
                    getMetals={getMetals}
                />
            </div>
        </>
    )
}



