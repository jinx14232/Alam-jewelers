export default function StoneInfo({ form, setForm, hasStones, setHasStones }) {

    function handleStoneChange(e, idx) {
        const { name, value } = e.target;

        setForm(prev =>
            prev.map((stone, i) =>
                i === idx
                    ? { ...stone, [name]: value }
                    : stone
            )
        );
    }

    function addField() {
        setForm(prev =>
            [...prev, { name: '', carat: '' }]
        )
    }

    function deleteField() {
        setForm(prev => {
            if (prev.length <= 1) return prev
            return prev.slice(0, -1)
        }
        )
    }

    return (
        <section className="form-section">
            <h2>Stone Information</h2>
            <div className="stone-select select-con select">
                <label >
                    <input
                        type="checkbox"
                        checked={hasStones}
                        onChange={() => setHasStones(!hasStones)}
                    />
                    <span>Does your prodeuct has stones?</span>
                </label>

                {hasStones &&
                    <>
                        <section className="form-grid" style={{ marginTop: '10px' }}>

                            {form.map((stone, idx) => (
                                <div key={idx}>
                                    <div className="form-field">

                                        <label htmlFor="name">
                                            Stone Name
                                        </label>

                                        <input
                                            id="name"
                                            name="name"
                                            placeholder="e.g Emrald"
                                            value={stone.name}
                                            onChange={(e) => handleStoneChange(e, idx)}
                                        />
                                    </div>
                                    <div className="form-field">

                                        <label className="jost" htmlFor="carat">
                                            Carat
                                        </label>
                                        <input
                                            id="carat"
                                            name="carat"
                                            placeholder="1.5"
                                            type="number"
                                            min={0}
                                            step={0.1}
                                            value={stone.carat}
                                            onChange={(e) => handleStoneChange(e, idx)}
                                        />

                                    </div>
                                </div>
                            ))}

                        </section>
                        <div className="field-btns">
                            <button className="btn filled" style={{ marginTop: '20px' }} onClick={(e) => { e.preventDefault(); addField() }}>
                                + Add Stone
                            </button>
                            <button className="btn filled" style={{ marginTop: '20px' }} onClick={(e) => { e.preventDefault(); deleteField() }}>
                                Delete Stone
                            </button>
                        </div>
                    </>
                }

            </div>

        </section>
    )
}