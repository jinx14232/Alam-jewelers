import Card from './Card.jsx'
import Loader from '../../../shared/Loader.jsx'
import React from 'react'
import { apiFetch } from '../../../shared/api.js'
function BarCatelog({ currentTab }) {

    //loading
    const [loadingBars, setLoadingBars] = React.useState(true)

    //bars
    const [bars, setBars] = React.useState([])
    //get bars
    React.useEffect(() => {
        async function getBars() {
            try {
                const result = await apiFetch('/client/barCard')

                console.log('recieved bars: ', result)
                setBars(result.data)

            } catch (error) {
                console.error(error)
                alert(error.message)
            }
            finally {
                setLoadingBars(false)
            }
        }
        getBars()
    }, [])

    const filteredBars = bars.filter(bar => bar.metal == currentTab)

    return (
        <>
            <section className='catelog' id='catelog'>
                <section className="category">
                    <h2>Bars</h2>
                    <div className="orn" />

                    {loadingBars ? <Loader variant='section' message='Loading Bars...' /> :

                        <div className="grid-wrap">

                            {filteredBars.length == 0 && <p>No item found!</p>}

                            <div className="grid">
                                {filteredBars.map((bar, idx) =>
                                    <Card
                                        key={idx}
                                        product={bar}
                                        link={`/bar/${bar.id}`}
                                    />
                                )}
                            </div>

                        </div>


                    }

                </section>

            </section>

        </>

    )
}

export default BarCatelog



