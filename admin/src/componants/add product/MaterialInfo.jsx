import Loader from "../../../../shared/Loader"
import { EmptyState, ErrorState } from '../../../../shared/StateMessages.jsx'

export default function MaterialInfo({ form, setForm, metals, loadingMetals, metalError, getMetals, selectedMetals, changeSelectedMetals }) {

    const handleMetalCheck = (mat) => {
        changeSelectedMetals((prevSelected) =>

            prevSelected.includes(mat)
                ? prevSelected.filter((item) => item.id !== mat.id)
                : [...prevSelected, mat]

        )
    }

    function handleMetalInfoChange(metalIndex, detailIndex, field, value) {

        setForm(prev =>
            prev.map((metal, i) =>
                i === metalIndex
                    ? {
                        ...metal,
                        details: metal.details.map((detail, j) =>
                            j === detailIndex
                                ? { ...detail, [field]: value }
                                : detail
                        )
                    }
                    : metal
            )
        )
    }

    function addMetalDetailField(_metal) {

        setForm(prev => {
            if (prev.length == 0) return [{
                ..._metal,
                details: [
                    { field: '', value: '' }
                ]
            }]
            return prev.map((metal, i) =>
                metal.id == _metal.id ?
                    {
                        ...metal,
                        details: [
                            ...metal.details,
                            { field: '', value: '' }
                        ]
                    }
                    : metal
            )
        }
        )

    }
    function removeMetalDetailField(id) {
        setForm(prev => {

            return prev.map((metal, i) =>
                metal.id == id ?
                    {
                        ...metal,
                        details: metal.details.length > 1 ? metal.details.slice(0, -1) : metal.details
                    }
                    : metal
            )
        }
        )
    }

    return (
        <>
            <section className="form-section">
                <h2>Metal Information</h2>
                <div className="metal-selection">
                    <p>Choose metals from following:</p>
                    <div className="metals select-con">
                        {loadingMetals ? <Loader message="Loading Metals..." /> :
                            metalError ?
                                <ErrorState
                                    message={metalError}
                                    onRetry={getMetals}
                                /> :

                                metals.map((metal) => (
                                    <div key={metal.name} className="metal select">
                                        <label>
                                            <input
                                                type="checkbox"
                                                checked={selectedMetals.some(mat => mat.id == metal.id)}
                                                onChange={() => handleMetalCheck(metal)}
                                            />
                                            <span>{metal.name}</span>
                                        </label>
                                    </div>
                                ))
                        }

                    </div>
                </div>

                {selectedMetals.map((metal, index) => (
                    <section key={index} className="form-section">
                        <h2 className="partition sub-heading" >{metal.name} Details</h2>
                        <p style={{ color: "var(--muted)" }}>Write exact words you want in field and value (purtity: 21k) etc. <br /> This information will be show as it is to client site</p>

                        {
                            form.map((metalInfo, metalIdx) => {

                                return (
                                    metalInfo.id == metal.id &&

                                    <section className="form-grid" key={metalIdx}>

                                        {metalInfo.details.map((detail, detailIdx) => (
                                            <>
                                                <div key={detailIdx + metalIdx + metalInfo.id} className="form-field">

                                                    <label className="jost" htmlFor="field">
                                                        Field
                                                    </label>

                                                    <input
                                                        id="field"
                                                        name="field"
                                                        placeholder="e.g Weight"
                                                        value={detail.field}
                                                        onChange={(e) => handleMetalInfoChange(metalIdx, detailIdx, 'field', e.target.value)}
                                                    />
                                                </div>
                                                <div key={detailIdx + metalIdx} className="form-field">

                                                    <label className="jost" htmlFor="value">
                                                        Value
                                                    </label>
                                                    <input
                                                        id="value"
                                                        name="value"
                                                        placeholder="1.5g"
                                                        value={detail.value}
                                                        onChange={(e) => handleMetalInfoChange(metalIdx, detailIdx, 'value', e.target.value)}

                                                    />

                                                </div>
                                            </>
                                        ))}

                                    </section>
                                )
                            })
                        }

                        <div className="field-btns">
                            <button className="btn filled" style={{ marginTop: '20px' }} onClick={(e) => { e.preventDefault(); addMetalDetailField(metal) }}>
                                + Add Field
                            </button>
                            <button className="btn filled" style={{ marginTop: '20px' }} onClick={(e) => { e.preventDefault(); removeMetalDetailField(metal.id) }}>
                                Delete Field
                            </button>
                        </div>

                    </section>
                ))}

            </section>


        </>
    )
}


