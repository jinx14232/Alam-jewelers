import Card from './Card.jsx'
import Loader from '../../../shared/Loader.jsx'
import React from 'react'
import Filter from './Filter.jsx'
import { apiFetch } from '../../../shared/api'
import { ErrorState, EmptyState } from '../../../shared/StateMessages.jsx'
import { notify, toast } from '../../../shared/notify.js'
import { useSearchParams } from 'react-router-dom'


function ProductCatelog({ currentTab }) {

    const [searchParams, setSearchParams] = useSearchParams();

    //loading
    const [loadingPro, setLoadingPro] = React.useState(true)
    const [loadingCat, setLoadingCat] = React.useState(true)
    const [loadingMet, setLoadingMet] = React.useState(true)

    //category
    const [categories, setCategories] = React.useState([])
    const [catError, setCatError] = React.useState(null)

    //get categories(ring etc) based on tab (gender)
    React.useEffect(() => {
        getCategory()
    }, [currentTab])

    //metals
    const [metals, setMetals] = React.useState([])
    const [metError, setMetError] = React.useState(null)

    //get metals
    React.useEffect(() => {
        getMetals()
    }, [])

    //products
    const [products, setProducts] = React.useState([])
    const [proError, setProError] = React.useState(null)

    //get products
    React.useEffect(() => {
        getProducts()
    }, [])

    //filters, -1 = all
    const metalFilter = searchParams.get('metal') || '-1'
    const catFilter = searchParams.get('category') || '-1'
    const stoneFilter = searchParams.get('stones') || '-1'

    //reset filters when tab changes
    React.useEffect(() => {
        handleCatFilter('-1')
    }, [currentTab])

    function handleStoneFilter(value) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev);
            params.set('stones', value);
            return params;
        })
    }

    function handleMetalFilter(value) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev);
            params.set('metal', value);
            return params;
        })
    }

    function handleCatFilter(value) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev);
            params.set('category', value);
            return params;
        })
    }


    const categoryData = React.useMemo(() => {

        return categories.map(cat => {
            const items = getFilteredItems(cat)
            return {
                ...cat,
                items
            }

        })

    }, [currentTab, products, categories, catFilter, metalFilter, stoneFilter])

    const sortedCategories = React.useMemo(() => {
        return [...categoryData].sort(
            (a, b) => b.items.length - a.items.length
        );

    }, [categoryData])

    return (
        <>
            <section className='catelog' id='catelog'>

                <Filter
                    filters={[
                        {
                            name: 'Select Category',
                            value: Number(catFilter),
                            setFilter: handleCatFilter,
                            options: categories,
                            loading: loadingCat,
                            error: catError,
                            refetch: getCategory
                        },
                        {
                            name: 'Select Metal',
                            value: Number(metalFilter),
                            setFilter: handleMetalFilter,
                            options: metals,
                            loading: loadingMet,
                            error: metError,
                            refetch: getMetals
                        },
                        {
                            name: 'Stones',
                            value: Number(stoneFilter),
                            setFilter: handleStoneFilter,
                            options: [{ name: 'Only Stones', id: 0 }, { name: 'No Stones', id: 1 }],
                            loading: false,
                            error: null,
                            refetch: null
                        }
                    ]}
                />

                {loadingCat ? <Loader message='Loading Categories...' /> :

                    catError ?
                        <ErrorState
                            message={catError}
                            onRetry={getCategory}
                        /> :
                        categories.length == 0 ?
                            <EmptyState
                                title='No Categories!'
                                message='No categories found'
                            /> :

                            sortedCategories.map((cat) => {

                                if (catFilter != -1 && cat.id != catFilter)
                                    return null

                                const items = cat.items

                                return (
                                    <section className="category" key={cat.id}>
                                        <h2>{cat.name}</h2>
                                        <div className="orn" />

                                        {loadingPro ? <Loader message='Loading Products...' /> :
                                            proError ?
                                                <ErrorState
                                                    message={proError}
                                                    onRetry={getProducts}
                                                /> :
                                                <div className="grid-wrap">
                                                    {items.length == 0 ?
                                                        <EmptyState
                                                            title='No products!'
                                                            message='There are no items to display'
                                                        /> :
                                                        <div className="grid">
                                                            {items.map((p, idx) =>
                                                                <Card
                                                                    key={idx}
                                                                    product={p}
                                                                    link={`/product/${p.id}`}
                                                                />
                                                            )}
                                                        </div>
                                                    }
                                                </div>
                                        }
                                    </section>
                                )
                            })}
            </section>
        </>
    )
    async function getCategory() {
        try {
            setLoadingCat(true)
            setCatError(null)
            const result = await apiFetch(`/genderCategories?gender=${currentTab}`)
            setCategories(result.data) // [{name, id}, ..]

        } catch (error) {
            setCatError(error.message)
            notify(error.message)
        }
        finally {
            setLoadingCat(false)
        }
    }
    async function getMetals() {
        try {
            setLoadingMet(true)
            setMetError(null)
            const result = await apiFetch('/metals')
            setMetals(result.data) // [{name, id}, ..]
        }
        catch (e) {
            setMetError(e.message)
            toast(e.message)
        } finally {
            setLoadingMet(false)
        }
    }
    async function getProducts() {
        try {
            setProError(null)
            setLoadingPro(true)
            const result = await apiFetch('/client/productCard')
            setProducts(result.data)

        } catch (error) {
            setProError(error.message)
            toast(error.message)
        }
        finally {
            setLoadingPro(false)
        }
    }
    function getFilteredItems(cat) {
        return products.filter(p => (
            p.gender === currentTab &&
            (catFilter != -1
                ? p.category_id == catFilter
                : p.category_id == cat.id
            )
            &&
            // Metal filter
            (
                metalFilter != -1
                    ? p.metals.some(id => id == metalFilter)
                    : true
            )
            &&
            // Stone filter
            (
                stoneFilter == -1 ? true
                    : stoneFilter == 0 ? p.stoneNames != null
                        : p.stoneNames == null
            )
        ))
    }

}

export default ProductCatelog
