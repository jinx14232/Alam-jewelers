import Card from './Card.jsx'
import Loader from '../../../shared/Loader.jsx'
import React from 'react'
import Filter from './Filter.jsx'
import { apiFetch } from '../../../shared/api'

function ProductCatelog(props) {

    //loading
    const [loadingPro, setLoadingPro] = React.useState(true)
    const [loadingCat, setLoadingCat] = React.useState(true)

    //category
    const [categories, setCategories] = React.useState([])

    //get categories(ring etc) based on tab (gender)
    React.useEffect(() => {
        async function getCategory() {
            try {

                const result = await apiFetch(`/genderCategories?gender=${props.currentTab}`)
                setCategories(result.data) // [{name, id}, ..]

            } catch (error) {
                console.error(error)
                alert(error.message)
            }
            finally {
                setLoadingCat(false)
            }
        }

        setLoadingCat(true)
        getCategory()

    }, [props.currentTab])

    //metals
    const [metals, setMetals] = React.useState([])
    //get metals
    React.useEffect(() => {

        async function getMetals() {
            try {
                const result = await apiFetch('/metals')
                setMetals(result.data) // [{name, id}, ..]
            }
            catch (e) {
                console.log('error mateials', e)
                alert(e.message)
            }
        }

        getMetals()

    }, [])

    //products
    const [products, setProducts] = React.useState([])
    //get products
    React.useEffect(() => {
        async function getProducts() {
            try {
                const result = await apiFetch('/client/productCard')
                console.log('card products: ', result.data)
                setProducts(result.data)

            } catch (error) {
                console.error(error)
                alert(error.message)
            }
            finally {
                setLoadingPro(false)
            }
        }

        getProducts()

    }, [])

    //filters, -1 = all
    const [metalFilter, setMetalFilter] = React.useState(-1)
    const [catFilter, setCatFilter] = React.useState(-1)

    //reset filters when tab changes
    React.useEffect(() => {
        setCatFilter(-1)
        setMetalFilter(-1)
    }, [props.currentTab])

    return (
        <>
            <section className='catelog' id='catelog'>

                <Filter
                    filters={[
                        {
                            name: 'Category',
                            value: catFilter,
                            setFilter: setCatFilter,
                            options: categories
                        },
                        {
                            name: 'Metal',
                            value: metalFilter,
                            setFilter: setMetalFilter,
                            options: metals
                        }
                    ]}
                />

                {!loadingCat ? categories.map((cat) => {

                    //filter items of specific category and metal
                    let items = products.filter(p => (
                        p.gender == props.currentTab &&
                        (catFilter != '-1' ? p.category_id == catFilter : p.category_id == cat.id) &&
                        //metal filter
                        (
                            metalFilter != -1 ?
                                p.metals.some(id => id == metalFilter) :
                                true
                        )
                    )
                    )

                    if (catFilter != -1 && cat.id != catFilter)
                        return <></>

                    return (
                        <section className="category" key={cat.id}>
                            <h2>{cat.name}</h2>
                            <div className="orn" />

                            {loadingPro ? <Loader message='Loading Products...' /> :

                                <div className="grid-wrap">
                                    {items.length == 0 && <p>No item found!</p>}
                                    <div className="grid">
                                        {items.map((p, idx) =>
                                            <Card
                                                key={idx}
                                                product={p}
                                                link={`/product/${p.id}`}

                                            />
                                        )}
                                    </div>
                                </div>
                            }

                        </section>

                    )

                }) : <Loader message='Loading Categories' />}

            </section>


        </>

    )
}

export default ProductCatelog
