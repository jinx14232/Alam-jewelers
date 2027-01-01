import Header from "./Header"
import react from "react"
import Loader from "../../../shared/Loader"
import Inventory from "./Inventory"
import { apiFetch } from '../../../shared/api'
import Overview from "./Overview"
import Featured from "./Featured"
import { useState } from "react"
import { toast } from '../../../shared/notify'

export default function () {

    const [loadingInv, setLoadingInv] = react.useState(true)
    const [loadingFeat, setLoadingFeat] = react.useState(true)
    // for featureing and availability
    const [updating, setUpdating] = useState(false)

    const [featureError, setFeatureError] = useState(null)
    const [invError, setInvError] = useState(null)

    const [products, setProducts] = react.useState([])
    const [bars, setBras] = react.useState([])

    const [ftProducts, setFtProducts] = react.useState([])
    const [ftBars, setFtBras] = react.useState([])

    const [invTracker, setInvTracker] = react.useState(0)

    react.useEffect(() => {
        gettInv()
    }, [invTracker])

    react.useEffect(() => {
        getFeat()
    }, [])

    async function handleFeature(item, isProduct) {

        item = { ...item, isFeatured: !item.isFeatured }

        try {
            setUpdating(true)
            const result = await apiFetch(isProduct ? `/admin/auth/updateFeatureProduct` : `/admin/auth/updateFeatureBar`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: item.id,
                    isFeatured: item.isFeatured
                }),
                credentials: 'include'
            })

            if (result.success) {
                toast(result.message)
                onFeature(item, isProduct)
            }
            else toast(result.message, 'warning')

        } catch (error) {

            console.log(error)
            toast(error.message, 'warning')

        } finally {
            setUpdating(false)
        }
    }

    function onFeature(item, isProduct) {
        if (isProduct) {
            //set inventory marking
            setProducts(prev =>

                prev.map(p =>
                    p.id === item.id
                        ? { ...p, isFeatured: item.isFeatured }
                        : p
                )
            )
            if (item.isFeatured)
                setFtProducts(prev => [item, ...prev])
            else
                setFeatureItems(item.id, isProduct)
        }
        else {
            setBras(prev =>
                prev.map(p =>
                    p.id === item.id
                        ? { ...p, isFeatured: item.isFeatured }
                        : p
                )
            )
            if (item.isFeatured)
                setFtBras(prev => [item, ...prev])
            else
                setFeatureItems(item.id, isProduct)

        }
    }

    //also call when deleting an item
    function setFeatureItems(id, isProduct) {
        if (isProduct)
            setFtProducts(prev =>
                prev.filter(p =>
                    p.id !== id
                )
            )
        else
            setFtBras(prev =>
                prev.filter(p =>
                    p.id !== id
                )
            )
    }

    async function handleAvailability(id, value, isProduct) {

        try {
            setUpdating(true)
            const result = await apiFetch(`/admin/auth/${isProduct ? 'productAvailability' : 'barAvailability'}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id,
                    status: value
                }),
                credentials: 'include'
            })

            if (result.success) {
                toast(result.message)
                next()
            }
            else toast(result.message, 'warning')

        } catch (error) {

            console.log(error)
            toast(error.message, 'warning')

        } finally {
            setUpdating(false)
        }

        function next() {
            if (isProduct) {

                setProducts(prev => (
                    prev.map(item =>
                        item.id === id
                            ? { ...item, availability: value }
                            : item
                    )
                ))

                setFtProducts(prev => (
                    prev.map(item =>
                        item.id === id
                            ? { ...item, availability: value }
                            : item
                    )
                ))

            }
            else {
                setBras(prev => (
                    prev.map(item =>
                        item.id === id
                            ? { ...item, availability: value }
                            : item
                    )
                ))

                setFtBras(prev => (
                    prev.map(item =>
                        item.id === id
                            ? { ...item, availability: value }
                            : item
                    )
                ))
            }
        }

    }
    return (
        <>
            {updating && <Loader variant="screen" message="Updating Status.." />}

            <div className="admin-page">

                <Header
                    heading='Dashboard'
                    subHeading='Recent Activities!'
                />

                <Overview tracker={invTracker} />

                <Featured
                    products={ftProducts}
                    bars={ftBars}
                    onFeature={handleFeature}
                    featureError={featureError}
                    loading={loadingFeat}
                    refresh={getFeat}
                />

                <Inventory
                    products={products}
                    bars={bars}
                    invError={invError}
                    refresh={gettInv}
                    loadingItems={loadingInv}
                    setInvTracker={setInvTracker}
                    onFeature={handleFeature}
                    setFeatureItems={setFeatureItems}
                    handleAvailability={(id, value, isProduct) => handleAvailability(id, value, isProduct)}
                />

            </div>
        </>
    )

    async function getFeat() {
        try {
            setLoadingFeat(true)
            setFeatureError(null)
            const result = await apiFetch(
                '/admin/auth/featureItems', { credentials: 'include' }
            )
            setFtProducts(result.data.products)
            setFtBras(result.data.bars)

        } catch (error) {
            console.error(error)
            setFeatureError(error.message)
            toast(error.message, 'warning')
        } finally {
            setLoadingFeat(false)
        }
    }

    async function gettInv() {
        try {
            setLoadingInv(true)
            setInvError(null)
            const result = await apiFetch(
                '/admin/auth/inventory?limit=5', { credentials: 'include' }
            )
            console.log(result.data.products)
            setProducts(result.data.products)
            setBras(result.data.bars)

        } catch (error) {
            setInvError(error.message)
            toast(error.message, 'warning')
        } finally {
            setLoadingInv(false)
        }
    }
}
