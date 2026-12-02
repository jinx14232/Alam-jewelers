import Header from "./Header"
import react from "react"
import Loader from "../../../shared/Loader"
import Inventory from "./Inventory"
import { apiFetch } from '../../../shared/api'
import Overview from "./Overview"
import Featured from "./Featured"
import { useState } from "react"
import { toast, confirmAction } from '../../../shared/notify'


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

                const result = await apiFetch(
                    '/admin/inventory?limit=5'
                )

                console.log('recieved data: ', result)
                setProducts(result.data.products)
                setBras(result.data.bars)

            } catch (error) {
                console.error(error)
                toast(error.message, 'warning')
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

                const result = await apiFetch(
                    '/admin/featureItems'
                )

                console.log('recieved features: ', result)
                setFtProducts(result.data.products)
                setFtBras(result.data.bars)

            } catch (error) {
                console.error(error)
                toast(error.message, 'warning')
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

            const result = await apiFetch(isProduct ? `/admin/updateFeatureProduct` : `/admin/updateFeatureBar`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: item.id,
                    isFeatured: item.isFeatured
                })
            })

            if (result.success) {
                toast(result.message)
                onFeature(item, isProduct)
            }
            else toast(result.message, 'warning')

        } catch (error) {

            console.error(error)
            toast(error.message, 'warning')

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
            {featuring && <Loader variant="screen" message="Updating Status.." />}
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
                    loading={loadingFeat}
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
