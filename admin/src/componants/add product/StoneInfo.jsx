export default function StoneInfo({ form, setForm, hasStones, setHasStones }) {
    return (
        <section className="form-section">
            <h2>Stone Information</h2>
            <div className="stone-select select-con select">
                <label>
                    <input
                        type="checkbox"
                        checked={hasStones}
                        onChange={() => setHasStones(!hasStones)}
                    />
                    <span>Does your prodeuct has stones</span>
                </label>

                {hasStones &&
                    <>
                        <section className="form-grid">

                            {form.map((stone, idx) => (
                                <>
                                    <div key={idx} className="form-field">

                                        <label htmlFor="name">
                                            Stone Name
                                        </label>

                                        <input
                                            id="name"
                                            name="name"
                                            placeholder="e.g Emrald"
                                            value={stone.name}
                                        //onChange={(e) => handleMetalInfoChange(metalIdx, detailIdx, 'field', e.target.value)}
                                        />
                                    </div>
                                    <div key={idx} className="form-field">

                                        <label className="jost" htmlFor="carat">
                                            Carat
                                        </label>
                                        <input
                                            id="carat"
                                            name="carat"
                                            placeholder="1.5c"
                                            type="number"
                                            min={0}
                                            //step={0.1}
                                            value={stone.carat}
                                        //onChange={(e) => handleMetalInfoChange(metalIdx, detailIdx, 'value', e.target.value)}
                                        />

                                    </div>
                                </>
                            ))}

                        </section>
                        <div className="field-btns">
                            <button className="btn filled" style={{ marginTop: '20px' }} onClick={(e) => { e.preventDefault(); }}>
                                + Add Stone
                            </button>
                            <button className="btn filled" style={{ marginTop: '20px' }} onClick={(e) => { e.preventDefault(); }}>
                                Delete Stone
                            </button>
                        </div>
                    </>
                }

            </div>

        </section>
    )
}