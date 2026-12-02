import { apiFetch } from '../../../shared/api'
import Header from "./Header"
import react from 'react'
import Rates from "./Rates"
import Loader from '../../../shared/Loader'
import { toast } from '../../../shared/notify'

export default function () {

    const [currentMetals, setCurrentMetals] = react.useState([])
    const [loading, setLoading] = react.useState(true)
    react.useEffect(() => {

        async function getMetals() {
            setLoading(true)
            try {
                const result = await apiFetch(
                    `/metals`
                )
                setCurrentMetals(result.data)
            } catch (error) {
                console.error(error)
                toast(error.message, 'warning')
            } finally {
                setLoading(false)
            }
        }
        getMetals()

    }, [])


    return (
        <>
            <div className="admin-page">
                <Header
                    heading='Metals/Rates'
                    subHeading='Set Rates of Gold'
                />

                <Rates />

                <section className="add-form">
                    <section className="form-section">
                        <h2>Current Metals</h2>
                        {loading ? <Loader variant='section' message='Loading Metals...' /> :

                            currentMetals.map(metal => (
                                <div className="category-group" key={metal.id}>
                                    <table>
                                        <tbody>

                                            <tr>
                                                <td>{metal.name}</td>

                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            ))

                        }
                    </section>
                </section>


            </div>

        </>
    )
}