import Card from './Card.jsx'
import Loader from '../../../shared/Loader.jsx'
import React from 'react'
import { apiFetch } from '../../../shared/api.js'
import { ErrorState, EmptyState } from '../../../shared/StateMessages.jsx'
import { toast } from '../../../shared/notify.js'

function BarCatelog({ currentTab }) {

    //loading
    const [loadingBars, setLoadingBars] = React.useState(true)
    const [barError, setBarError] = React.useState(null)
    //bars
    const [bars, setBars] = React.useState([])

    //get bars
    React.useEffect(() => {
        getBars()
    }, [])

    const filteredBars = bars.filter(bar => bar.metal == currentTab)

    return (
        <>
            <section className='catelog' id='catelog'>
                <section className="category">
                    <h2>Bars</h2>
                    <div className="orn" />

                    {loadingBars ? <Loader message='Loading Bars...' /> :
                        barError ?
                            <ErrorState
                                message={barError}
                                onRetry={getBars}
                            /> :
                            <div className="grid-wrap">

                                {filteredBars.length == 0 ?
                                    <EmptyState
                                        title='No Bars Found!'
                                        message='There are no Bars availble'
                                    /> :
                                    <div className="grid">
                                        {filteredBars.map((bar, idx) =>
                                            <Card
                                                key={idx}
                                                product={bar}
                                                link={`/bar/${bar.id}`}
                                                bar={true}
                                            />
                                        )}
                                    </div>
                                }
                            </div>


                    }

                </section>

            </section>

        </>
    )

    async function getBars() {
        try {
            setLoadingBars(true)
            setBarError(null)
            const result = await apiFetch('/client/barCard')
            setBars(result.data)

        } catch (error) {
            setBarError(error.message)
            toast(error.message)
        }
        finally {
            setLoadingBars(false)
        }
    }
}

export default BarCatelog



