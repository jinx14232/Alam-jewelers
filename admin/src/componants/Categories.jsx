import { apiFetch } from '../../../shared/api'
import Header from "./Header"
import react from "react"
import Loader from '../../../shared/Loader'
import { toast, confirmAction } from '../../../shared/notify'
import { ErrorState, EmptyState } from '../../../shared/StateMessages'

export default function () {

    const Audience = {
        'women': 'Women',
        'men': 'Men',
        'newBorn': 'New Born'
    }

    const [loadingCat, setLoadingCat] = react.useState(true)
    const [action, setAction] = react.useState(false)
    const [currentCategories, setCurrentCategories] = react.useState({})
    const [refresh, setRefresh] = react.useState(0)
    const [catError, setCatError] = react.useState(null)

    function handleSubmit(e) {
        e.preventDefault()
        const formData = new FormData(e.target)
        const categories = Object.fromEntries(formData)

        async function addCategory() {
            try {
                setAction(true)
                const result = await apiFetch(
                    '/admin/auth/addCategory',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(categories),
                        credentials: 'include'
                    }
                )
                if (result.success) {
                    toast(result.message)
                    setRefresh(prev => prev + 1)

                } else toast(result.message, 'warning')

            } catch (err) {
                toast(err.message, 'warning')
            }
            finally {
                setAction(false)
            }
        }
        addCategory()

    }

    async function deleteCat(id) {

        const confirmed = await confirmAction(
            'Delete Category?',
            'This action cannot be undone.',
            'Yes, delete it'
        )

        if (!confirmed) return;

        try {
            setAction(true)

            const result = await apiFetch(
                `/admin/auth/category/${id}`,
                {
                    method: 'DELETE',
                    credentials: 'include'
                }
            )

            if (result.success) {
                toast(result.message)
                setRefresh(prev => prev + 1)

            } else toast(result.message, 'warning')

        } catch (err) {
            toast(err.message, 'warning');
        }
        finally {
            setAction(false)
        }
    }

    react.useEffect(() => {
        getCategory()
    }, [refresh])

    async function getCategory() {
        try {
            setLoadingCat(true)
            setCatError(null)
            const result = await apiFetch(
                `/rawCategories`
            )

            const groupedCategories = result.data.reduce((acc, cat) => {
                if (!acc[cat.audience]) {
                    acc[cat.audience] = [];
                }

                acc[cat.audience].push(cat);

                return acc;
            }, {});

            setCurrentCategories(groupedCategories)

        } catch (error) {
            setCatError(error.message)
            toast(error.message, 'warning')
        }
        finally {
            setLoadingCat(false)
        }
    }

    return (
        <>
            {action && <Loader variant='screen' message='Please Wait...' />}
            <div className="admin-page">
                <Header
                    heading='Add New Categories'
                    subHeading='Give Women, Men and New borns some new collection'
                />
                <form className="add-form" onSubmit={handleSubmit} >

                    <section className="form-section">
                        <h2>Add Category</h2>
                        <section className="form-grid">
                            <div className="form-field">

                                <label htmlFor="category">
                                    Category Name <span className="required">*</span>
                                </label>

                                <input
                                    id="category"
                                    name="name"
                                    type="text"
                                    placeholder="e.g. Necklaces"
                                    required
                                />
                            </div>
                            <div className="form-field">

                                <label htmlFor="audience">
                                    Audience <span className="required">*</span>
                                </label>

                                <select
                                    id="audience"
                                    name="audience"
                                    required
                                >
                                    <option value="">Select Audience</option>
                                    <option value="women">Women</option>
                                    <option value="men">Men</option>
                                    <option value="newBorn">New Born</option>
                                </select>

                            </div>
                        </section>

                        <button className="btn filled" type="submit" style={{ marginTop: '20px' }} >+ Add</button>

                    </section>
                </form>
                <section className="add-form">

                    <section className="form-section">
                        <h2>Current Categories</h2>
                        {loadingCat ? <Loader variant='section' message='Loading Categories...' /> :
                            catError ?
                                <ErrorState
                                    message={catError}
                                    onRetry={getCategory}
                                /> :
                                <>
                                    {

                                        Object.entries(currentCategories).length == 0 ?

                                            <EmptyState
                                                title='No catgeories found!'
                                                message="There are no categories to display!"
                                            /> :
                                            Object.entries(currentCategories).map(([audience, cats]) => (
                                                <div className="category-group" key={audience}>
                                                    <table>
                                                        <thead>
                                                            <tr>
                                                                <th>{Audience[audience]}</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {cats.map(cat => (
                                                                <tr key={cat.id}>
                                                                    <td>{cat.name}</td>
                                                                    <td><button onClick={() => deleteCat(cat.id)} >delete</button></td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            ))
                                    }
                                </>
                        }
                    </section>
                </section>
            </div>

        </>
    )
}