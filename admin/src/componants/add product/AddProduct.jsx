
import { useState, useEffect } from 'react'
import Header from '../Header.jsx'
import Form from './Form.jsx'
import { apiFetch } from '../../../../shared/api.js'
import { toast } from '../../../../shared/notify.js'

export default function AddProduct() {


    const [metals, setMetals] = useState([])
    useEffect(() => {

        async function getMetals() {
            try {
                const data = await apiFetch('/metals')
                setMetals(data.data)
            }
            catch (e) {
                console.error('error mateials', e.message)
                toast(e.message, 'warning')
            }
        }

        getMetals()

    }, [])

    return (
        <>
            <div className="admin-page">
                <Header
                    heading='Add New Product'
                    subHeading='Add a new piece to your jewelry collection.'
                />
                <Form
                    metals={metals}
                />
            </div>
        </>
    )
}



