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

    const stones = [{ name: 'Only Stones', id: 0 }, { name: 'No Stones', id: 1 }]

    //from url/filter
    const selectedCategory = categories.find(
        category =>
            category.name.toLowerCase() === searchParams.get('category')?.toLowerCase()
    )
    const selectedMetal = metals.find(
        metal =>
            metal.name.toLowerCase() === searchParams.get('metal')?.toLowerCase()
    )
    const selectedStone = stones.find(
        stone =>
            stone.name.toLowerCase() === searchParams.get('stones')?.toLowerCase()
    )


    //filters, -1 = all
    const metalFilterId = selectedMetal?.id ?? -1
    const catFilterId = selectedCategory?.id ?? -1
    const stoneFilterId = selectedStone?.id ?? -1

    function handleStoneFilter(value) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev);
            if (value == '-1' || value == '')
                params.delete('stones')
            else
                params.set('stones', value)
            return params;
        })
    }

    function handleMetalFilter(value) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev);
            if (value == '-1' || value == '')
                params.delete('metal')
            else
                params.set('metal', value)
            return params;
        })
    }

    function handleCatFilter(value) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev);
            if (value == '-1' || value == '')
                params.delete('category')
            else
                params.set('category', value)
            return params;
        })

    }

    const categoryData = React.useMemo(() => {

        return categories.filter(cat => catFilterId == -1 || cat.id == catFilterId).map(cat => {
            const items = getFilteredItems(cat)
            return {
                ...cat,
                items
            }

        })

    }, [currentTab, products, categories, catFilterId, metalFilterId, stoneFilterId])

    const sortedCategories = React.useMemo(() => {
        return [...categoryData].sort(
            (a, b) => b.items.length - a.items.length
        );

    }, [categoryData])

    console.log('category ', selectedCategory, 'metal ', selectedMetal, 'stone ', selectedStone)
    return (
        <>
            <section className='catelog' id='catelog'>

                <Filter
                    filters={[
                        {
                            name: 'Select Category',
                            value: selectedCategory?.name ?? 'All',
                            setFilter: handleCatFilter,
                            options: categories,
                            loading: loadingCat,
                            error: catError,
                            refetch: getCategory
                        },
                        {
                            name: 'Select Metal',
                            value: selectedMetal?.name ?? 'All',
                            setFilter: handleMetalFilter,
                            options: metals,
                            loading: loadingMet,
                            error: metError,
                            refetch: getMetals
                        },
                        {
                            name: 'Stones',
                            value: selectedStone?.name ?? 'All',
                            setFilter: handleStoneFilter,
                            options: stones,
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
            p.category_id == cat.id
            &&
            // Metal filter
            (
                metalFilterId != -1
                    ? p.metals.some(id => id == metalFilterId)
                    : true
            )
            &&
            // Stone filter
            (
                stoneFilterId == -1 ? true
                    : stoneFilterId == 0 ? p.stoneNames != null
                        : p.stoneNames == null
            )
        ))
    }

}

export default ProductCatelog
