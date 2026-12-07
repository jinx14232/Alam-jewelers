import { apiFetch } from '../../../shared/api'
import Header from "./Header"
import react from 'react'
import Rates from "./Rates"
import Loader from '../../../shared/Loader'
import { toast } from '../../../shared/notify'
import { EmptyState, ErrorState } from '../../../shared/StateMessages'

export default function () {

    const [currentMetals, setCurrentMetals] = react.useState([])
    const [loading, setLoading] = react.useState(true)
    const [metalError, setMetalError] = react.useState(null)

    react.useEffect(() => {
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
                            metalError ?
                                <ErrorState
                                    message={metalError}
                                    onRetry={getMetals}
                                /> :
                                currentMetals.length == 0 ?
                                    <EmptyState title="No items found!" message="No Metals found in system" />
                                    :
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
    async function getMetals() {
        try {
            setLoading(true)
            setMetalError(null)
            const result = await apiFetch(
                `/metals`
            )
            setCurrentMetals(result.data)
        } catch (error) {
            setMetalError(error.message)
            toast(error.message, 'warning')
        } finally {
            setLoading(false)
        }
    }
}