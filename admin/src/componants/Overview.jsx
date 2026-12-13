import react from "react"
import Loader from "../../../shared/Loader"
import { apiFetch } from '../../../shared/api'
import { toast } from '../../../shared/notify'
import { ErrorState } from "../../../shared/StateMessages"

export default function Overview({ tracker }) {

    const [data, setData] = react.useState({})
    const [loading, setLoading] = react.useState(true)
    const [dataError, setError] = react.useState(null)

    react.useEffect(() => {
        getData()
    }, [tracker])

    const labels = {
        women: 'Women',
        men: 'Men',
        newBorn: 'New Born'
    }

    return (
        <>
            <section className="add-form">
                <section className="form-section">
                    <h2>Overview</h2>
                    {loading ? <Loader variant="section" message="Loading Overview..." /> :
                        dataError ?
                            <ErrorState
                                message={dataError}
                                onRetry={getData}
                            />
                            :
                            <section className="form-grid">
                                <div className="overview">
                                    <h1>{data['totalProducts'] ? data['totalProducts'].totalProducts : null}</h1>
                                    <p>Total Products</p>
                                </div>
                                <div className="overview">
                                    <h1>{data['totalBars'] ? data['totalBars'].totalBars : null}</h1>
                                    <p>Total Bars</p>
                                </div>
                                <div className="overview">
                                    <h1>{data['totalStonesPro'] ? data['totalStonesPro'].totalStonesPro : null}</h1>
                                    <p>Total Stoned Products</p>
                                </div>
                                <div className="overview">
                                    <h1>{data['totalCat'] ? data['totalCat'].totalCat : null}</h1>
                                    <p>Categories across Audiences</p>
                                </div>
                                <div className="overview">
                                    <h1>{data['totalMetals'] ? data['totalMetals'].totalMetals : null}</h1>
                                    <p>Metals</p>
                                </div>
                            </section>

                    }

                </section>

                <section className="form-section">
                    <h2>Products By categories</h2>
                    {loading ? <Loader variant="section" message="Loading Overview..." /> :
                        dataError ?
                            <ErrorState
                                message={dataError}
                                onRetry={getData}
                            />
                            :
                            <>
                                {
                                    data['categoryGroup'] ?
                                        data['categoryGroup'].map(item => (
                                            <div className="chart-item" key={item.audience}>

                                                <div className="chart-info">
                                                    <span>{labels[item.audience]}</span>
                                                    <span>{item.total}</span>
                                                </div>

                                                <div className="chart-track">
                                                    <div
                                                        className="chart-bar"
                                                        style={{
                                                            width: `${(item.total / data['totalProducts'].totalProducts) * 100}%`
                                                        }}
                                                    />
                                                </div>

                                            </div>

                                        ))
                                        :
                                        <p className="empty-inventory">No data found!</p>
                                }
                            </>
                    }

                </section>
            </section>
        </>
    )
    async function getData() {
        try {
            setLoading(true)
            setError(null)
            const result = await apiFetch(
                '/admin/auth/overview', { credentials: 'include' }
            )
            console.log(result.data)
            setData(result.data)

        } catch (error) {
            setError(error.message)
            toast(error.message, 'warning')
        } finally {
            setLoading(false)
        }
    }
}
