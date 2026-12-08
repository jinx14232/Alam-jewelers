
import { useEffect, useState } from 'react';
import { apiFetch } from '../../../shared/api'
import Loader from '../../../shared/Loader';
import { toast } from '../../../shared/notify';
import { ErrorState } from '../../../shared/StateMessages';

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

function LiveRates() {

    const [rates, setRates] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadRates()
    }, [])

    return (
        <section className='rate-section'>

            <section className="live-rates">

                <div className="rates-heading">
                    <div>
                        <h2>Today's Gold Rates</h2>
                        <p>Updated by Alam Jewellers</p>
                    </div>

                </div>

                {loading && !rates && (
                    <Loader message="Loading Current Rates..." />
                )}

                {error && (
                    <ErrorState
                        message={error}
                        onRetry={loadRates}
                    />
                )}

                {rates && (
                    <>
                        <div className="gold-rate-grid">

                            <div className="gold-rate-card primary-rate">
                                <span>24K GOLD</span>
                                <h3>
                                    {formatPKR(rates.price_24)}
                                </h3>
                                <small>Per Tola</small>
                            </div>

                            <div className="gold-rate-card">
                                <span>22K GOLD</span>
                                <h3>
                                    {formatPKR(rates.price_22)}
                                </h3>
                                <small>Per Tola</small>
                            </div>
                            <div className="gold-rate-card">
                                <span>21K GOLD</span>
                                <h3>
                                    {formatPKR(rates.price_21)}
                                </h3>
                                <small>Per Tola</small>
                            </div>
                            <div className="gold-rate-card">
                                <span>20K GOLD</span>
                                <h3>
                                    {formatPKR(rates.price_20)}
                                </h3>
                                <small>Per Tola</small>
                            </div>
                            <div className="gold-rate-card">
                                <span>18K GOLD</span>
                                <h3>
                                    {formatPKR(rates.price_18)}
                                </h3>
                                <small>Per Tola</small>
                            </div>
                        </div>

                        <div className="market-details">
                            <div>
                                <span>International Gold</span>
                                <strong>{formatUSD(rates.international_rate)} / oz</strong>
                            </div>

                            <div>
                                <span>USD / PKR</span>
                                <strong>{formatPKR(rates.exchange_rate)}</strong>
                            </div>
                        </div>

                        <div className="rates-footer">
                            <span><a href="#contact">Contact</a> us in case of any confusion</span>
                        </div>
                    </>
                )}

            </section>
            <section className="disclaimer">
                <h2>About Rates</h2>
                <p>
                    The gold and silver rates displayed on this website are set and updated by Alam Jewelers. <br />
                    Rates are subject to change without prior notice. Final product prices may vary depending on weight, purity, making charges, and prevailing market conditions.
                </p>
                <a href="https://www.pakgold.net/" target="_blank" >Check market Rates from Pak Gold</a>

            </section>

        </section>

    )
    async function loadRates() {
        try {
            setLoading(true)
            setError('');

            const res = await apiFetch('/client/goldRates')
            setRates(res.data[0]);

        } catch (err) {
            setError(err.message);
            toast(err.message)
        } finally {
            setLoading(false);
        }
    }
}

export default LiveRates;
