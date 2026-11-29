import Header from "./Header"
import react from "react"
import Loader from "./Loader"
import Inventory from "./Inventory"
import { apiFetch } from "../api"
import Overview from "./Overview"
import Featured from "./Featured"
import { useState } from "react"

export default function () {

    const [loadingInv, setLoadingInv] = react.useState(true)
    const [loadingFeat, setLoadingFeat] = react.useState(true)
    const [featuring, setFeaturing] = useState(false)

    const [products, setProducts] = react.useState([])
    const [bars, setBras] = react.useState([])

    const [ftProducts, setFtProducts] = react.useState([])
    const [ftBars, setFtBras] = react.useState([])

    const [invTracker, setInvTracker] = react.useState(0)

    react.useEffect(() => {
        setLoadingInv(true)
        async function gettInv() {

            try {

                const response = await apiFetch(
                    '/admin/inventory?limit=5'
                )

                if (!response.ok) {
                    throw new Error('Something went wrong in request! Failed to get inventory')
                }

                const res = await response.json()
                console.log('recieved data: ', res)
                setProducts(res.products)
                setBras(res.bars)

            } catch (error) {
                console.error(error)
                alert('Error occored in inventory')
            } finally {
                setLoadingInv(false)
            }
        }
        gettInv()
    }, [invTracker])

    //getting feature products once
    react.useEffect(() => {
        setLoadingFeat(true)
        async function getFeat() {

            try {

                const response = await apiFetch(
                    '/admin/featureItems'
                )

                if (!response.ok) {
                    throw new Error('Something went wrong in request! Failed to get inventory')
                }

                const data = await response.json()
                console.log('recieved features: ', data)
                setFtProducts(data.products)
                setFtBras(data.bars)

            } catch (error) {
                console.error(error)
                alert('Error occored in featured products')
            } finally {
                setLoadingFeat(false)
            }
        }
        getFeat()
    }, [])


    async function handleFeature(item, isProduct) {

        setFeaturing(true)
        item = { ...item, isFeatured: !item.isFeatured }
        try {

            const response = await apiFetch(isProduct ? `/admin/updateFeatureProduct` : `/admin/updateFeatureBar`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: item.id,
                    isFeatured: item.isFeatured
                })
            })

            if (!response.ok) {
                alert('Error occoured')
                throw new Error('Failed to feature product')
            }

            const res = await response.json()
            alert(res.message)

            //set local inventory
            onFeature(item, isProduct)

        } catch (error) {

            console.log(error)
            alert('Error occoured')

        } finally {
            setFeaturing(false)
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

    return (
        <>
            {(featuring || loadingFeat) && <Loader />}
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
                />

                <Inventory
                    products={products}
                    bars={bars}
                    loadingItems={loadingInv}
                    setInvTracker={setInvTracker}
                    onFeature={handleFeature}
                    setFeatureItems={setFeatureItems}
                />

            </div>
        </>
    )
}
