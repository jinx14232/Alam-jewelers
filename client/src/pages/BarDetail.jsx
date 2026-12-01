import BarDetails from '../../../shared/BarDetails.jsx'
import React from 'react';
import { useParams } from 'react-router-dom';
import { apiFetch } from '../../../shared/api.js';

export default function BarDetail() {

    const { id } = useParams();
    const [bar, setBar] = React.useState({})
    const [loading, setLoading] = React.useState(true)

    React.useEffect(() => {

        async function getBar() {
            try {

                const result = await apiFetch(`/client/bar/${id}`)
                console.log('recieved bar: ', result.data)
                setBar(result.data)

            } catch (error) {
                console.error(error)
                alert(error.message)
            }
            finally {
                setLoading(false)
            }
        }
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
        />

    );
}