import React from "react"
import Loader from "./Loader.jsx"
import { apiFetch } from '../api.js'

export default function Rates() {

    const [changing, setChanging] = React.useState(false)

    const formatPKR = (price) =>
        new Intl.NumberFormat('en-PK', {
            style: 'currency',
            currency: 'PKR',
            maximumFractionDigits: 2
        }).format(price)
    const formatUSD = (price) =>
        new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 2
        }).format(price);

    const [goldRates, setGoldRates] = React.useState([])
    const [iGoldRate, setIGoldRate] = React.useState(0)
    const [exRate, setExRate] = React.useState(0)

    React.useEffect(() => {

        async function geRates() {
            try {
                setChanging(true)
                const res = await apiFetch(`/admin/getRates`)
                if (!res.ok) {
                    throw new Error('Failed to update gold rate');
                }
                const data = await res.json()
                setGoldRates(
                    [18, 20, 21, 22, 24].map(purity => ({
                        purity,
                        rate: data[`price_${purity}`]
                    }))
                )
                setIGoldRate(data['international_rate'])
                setExRate(data['exchange_rate'])

            } catch (error) {
                console.log(error)
            } finally {
                setChanging(false)
            }
        }
        geRates()
    }, [])

    async function handleGoldSubmit(formData) {

        const purity = formData.get('purity')
        const rate = formData.get('rate')

        setGoldRates(prev =>
            prev.map(rateData =>
                rateData.purity == purity ?
                    { ...rateData, rate: rate } :
                    rateData
            )
        )

        try {
            setChanging(true)
            const res = await apiFetch('/admin/changeGoldRate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    purity,
                    rate
                })

            })
            if (!res.ok) {
                throw new Error('Failed to update gold rate');
            }
            const data = await res.json();
            alert(data.message)

        } catch (error) {
            alert('error occured')
            console.log(error)
        } finally {
            setChanging(false)
        }
    }
    async function handleIGoldSubmit(formData) {

        const rate = formData.get('rate')
        setIGoldRate(rate)

        try {
            setChanging(true)
            const res = await apiFetch('/admin/changeIGoldRate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    rate
                })

            })
            if (!res.ok) {
                throw new Error('Failed to update gold rate');
            }
            const data = await res.json();
            alert(data.message)

        } catch (error) {
            alert('error occured')
            console.log(error)
        } finally {
            setChanging(false)
        }

    }
    async function handleExcSubmit(formData) {

        const rate = formData.get('rate')
        setExRate(rate)

        try {
            setChanging(true)
            const res = await apiFetch('/admin/changeExcRate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    rate
                })

            })
            if (!res.ok) {
                throw new Error('Failed to update gold rate');
            }
            const data = await res.json();
            alert(data.message)

        } catch (error) {
            alert('error occured')
            console.log(error)
        } finally {
            setChanging(false)
        }

    }

    return (
        <>
            {changing && <Loader />}
            <section className="add-form">
                <section className="form-section">
                    <h2>Current Rates</h2>
                    <section className="form-grid">
                        {
                            goldRates.map((data, id) =>
                                <div className="overview rate-card" key={id}>
                                    <span>{data.purity}K GOLD</span>
                                    <h3>
                                        {formatPKR(data.rate)}
                                    </h3>
                                    <small>Per Tola</small>
                                </div>
                            )
                        }
                        {
                            <div className="overview rate-card">
                                <span>International Gold</span>
                                <h3>
                                    {formatUSD(iGoldRate)}
                                </h3>
                                <small>Per ounze</small>
                            </div>
                        }
                        {
                            <div className="overview rate-card">
                                <span>Dollar Rate</span>
                                <h3>
                                    {formatPKR(exRate)}
                                </h3>
                                <small>USK / PKR</small>
                            </div>
                        }

                    </section>
                </section>

                <form className="form-section" action={handleGoldSubmit}>
                    <h2>Change Gold Rate</h2>
                    <section className="form-grid">
                        <div className="form-field">

                            <label htmlFor="purity">
                                Gold Purity (k)<span className="required">*</span>
                            </label>

                            <select
                                id="purity"
                                name="purity"
                                required
                            >
                                <option value="">Select Purity</option>
                                <option value="18">18k</option>
                                <option value="20">20k</option>
                                <option value="22">22k</option>
                                <option value="21">21k</option>
                                <option value="24">24k</option>

                            </select>
                        </div>
                        <div className="form-field">

                            <label htmlFor="rate">
                                Rate Per Tola (PKR) <span className="required">*</span>
                            </label>

                            <input
                                id="rate"
                                name="rate"
                                type="number"
                                min="0"
                                placeholder="e.g. 4100000"
                                required
                            />

                        </div>
                    </section>
                    <button className="btn filled" type="submit" style={{ marginTop: '20px' }} >Change Gold Rate</button>

                </form>

                <form className="form-section" action={handleIGoldSubmit}>
                    <h2>Change International Gold Rate</h2>
                    <section className="form-grid">

                        <div className="form-field">

                            <label htmlFor="rate">
                                Rate Per Ounze ($) <span className="required">*</span>
                            </label>

                            <input
                                id="rate"
                                name="rate"
                                type="number"
                                min="0"
                                step='0.1'
                                placeholder="e.g. 4100000"
                                required
                            />

                        </div>
                    </section>
                    <button className="btn filled" type="submit" style={{ marginTop: '20px' }} >Change International Gold Rate</button>

                </form>

                <form className="form-section" action={handleExcSubmit}>
                    <h2>Change Dollar exchange Rate</h2>
                    <section className="form-grid">

                        <div className="form-field">

                            <label htmlFor="rate">
                                Dollar Rate (PKR) <span className="required">*</span>
                            </label>

                            <input
                                id="rate"
                                name="rate"
                                type="number"
                                min="0"
                                step='0.1'
                                placeholder="e.g. 4100000"
                                required
                            />

                        </div>
                    </section>
                    <button className="btn filled" type="submit" style={{ marginTop: '20px' }} >Change Dollar Exchnage Rate</button>

                </form>


            </section>
        </>
    )
}