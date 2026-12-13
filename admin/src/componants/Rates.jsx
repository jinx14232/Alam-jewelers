import React from "react"
import Loader from "../../../shared/Loader";
import { apiFetch } from '../../../shared/api'
import { toast } from '../../../shared/notify'
import { ErrorState } from "../../../shared/StateMessages";

export default function Rates() {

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

    const [changing, setChanging] = React.useState(false)
    const [loadindRates, setLoadindRates] = React.useState(false)

    const [rateError, setRateError] = React.useState(null)

    React.useEffect(() => {
        geRates()
    }, [])

    async function handleGoldSubmit(formData, form) {

        const purity = formData.get('purity')
        const rate = formData.get('rate')

        setChanging(true)
        try {
            const result = await apiFetch('/admin/auth/changeGoldRate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    purity,
                    rate
                }),
                credentials: 'include'

            })
            if (result.success) {
                toast(result.message)
                setGoldRates(prev =>
                    prev.map(rateData =>
                        rateData.purity == purity ?
                            { ...rateData, rate: rate } :
                            rateData
                    )
                )
                form.reset()

            } else
                toast(result.message, 'warning')


        } catch (error) {
            toast(error.message, 'warning')
            console.log(error)
        } finally {
            setChanging(false)
        }
    }
    async function handleIGoldSubmit(formData, form) {

        const rate = formData.get('rate')

        setChanging(true)
        try {
            const res = await apiFetch('/admin/auth/changeIGoldRate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    rate
                }),
                credentials: 'include'

            })
            if (res.success) {
                toast(res.message)
                setIGoldRate(rate)
                form.reset()
            } else
                toast(res.message, 'warning')

        } catch (error) {
            toast(error.message, 'warning')
            console.log(error)
        } finally {
            setChanging(false)
        }

    }
    async function handleExcSubmit(formData, form) {

        const rate = formData.get('rate')
        setChanging(true)
        try {
            const res = await apiFetch('/admin/auth/changeExcRate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    rate
                }),
                credentials: 'include'

            })
            if (res.success) {
                toast(res.message)
                setExRate(rate)
                form.reset()
            } else
                toast(res.message, 'warning')

        } catch (error) {
            toast(error.message, 'warning')
            console.log(error)
        } finally {
            setChanging(false)
        }

    }
    return (
        <>
            {changing &&
                <Loader variant="screen" message="Changing Rate..." />
            }

            <section className="add-form">
                <section className="form-section">
                    <h2>Current Rates</h2>
                    <div className="container">
                        {loadindRates ? <Loader variant="section" message="Loading Rates..." /> :
                            rateError ?
                                <ErrorState
                                    message={rateError}
                                    onRetry={geRates}
                                /> :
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
                        }
                    </div>
                </section>

                <form className="form-section" onSubmit={(e) => {
                    e.preventDefault();
                    handleGoldSubmit(new FormData(e.currentTarget), e.currentTarget);
                }}>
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

                <form className="form-section" onSubmit={(e) => {
                    e.preventDefault();
                    handleIGoldSubmit(new FormData(e.currentTarget), e.currentTarget);
                }}>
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

                <form className="form-section" onSubmit={(e) => {
                    e.preventDefault();
                    handleExcSubmit(new FormData(e.currentTarget), e.currentTarget);
                }}>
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
    async function geRates() {
        try {
            setLoadindRates(true)
            setRateError(null)
            const res = await apiFetch(`/admin/auth/getRates`, { credentials: 'include' })
            setGoldRates(
                [18, 20, 21, 22, 24].map(purity => ({
                    purity,
                    rate: res.data[`price_${purity}`]
                }))
            )
            setIGoldRate(res.data['international_rate'])
            setExRate(res.data['exchange_rate'])

        } catch (error) {
            setRateError(error.message)
            toast(error.message, 'warning')
        } finally {
            setLoadindRates(false)
        }
    }
}