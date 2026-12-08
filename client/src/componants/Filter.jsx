import Loader from "../../../shared/Loader"
import { ErrorState } from "../../../shared/StateMessages.jsx"

export default function Filter(props) {
    return (
        <div className="filters">
            {
                props.filters.map((filter, idx) => (
                    <div className="filter-cont" key={idx}>
                        {filter.loading ?
                            <Loader
                                message={`Loading ${filter.name}...`}
                            /> :
                            filter.error ?
                                <ErrorState
                                    message={filter.error}
                                    onRetry={filter.refetch}
                                /> :
                                <>
                                    <label htmlFor="filter-select">
                                        Select {filter.name}
                                    </label>
                                    <select
                                        className="filter-select"
                                        name="filter"
                                        value={filter.value}
                                        onChange={(e) => filter.setFilter(e.currentTarget.value)}
                                    >
                                        {
                                            filter.options.length == 0 ?
                                                <option
                                                    value=''
                                                >
                                                    No options available!
                                                </option> :

                                                <>
                                                    <option value="-1">All</option>

                                                    {
                                                        filter.options.map((opt, id) => (
                                                            <option
                                                                key={id}
                                                                value={opt.id}
                                                            >
                                                                {opt.name}
                                                            </option>
                                                        ))
                                                    }
                                                </>

                                        }

                                    </select>
                                </>
                        }
                    </div>
                ))
            }

        </div>

    )
}
