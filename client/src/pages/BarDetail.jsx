import BarDetails from '../../../shared/BarDetails.jsx'
import React from 'react';
import { useParams } from 'react-router-dom';
import { apiFetch } from '../../../shared/api.js';
import { toast } from '../../../shared/notify.js'

export default function BarDetail() {

    const { id } = useParams();
    const [bar, setBar] = React.useState({})
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState(null)

    React.useEffect(() => {
        getBar()
    }, [id])

    const breadCrumbs = [
        {
            name: 'Home',
            link: '/'
        },
        {
            name: 'Bars',
            link: `/bars`
        },
        {
            name: bar.metal,
            link: `/bars?tab=${bar.metal}`
        },
        {
            name: bar.code,
            link: ''
        }

    ]

    return (
        <BarDetails
            loading={loading}
            breadCrumbs={breadCrumbs}
            bar={bar}
            error={error}
            refresh={getBar}
        />

    )
    async function getBar() {
        try {
            setLoading(true)
            setError(null)
            const result = await apiFetch(`/client/bar/${id}`)
            setBar(result.data)

        } catch (error) {
            setError(error.message)
            toast(error.message)
        }
        finally {
            setLoading(false)
        }
    }
}