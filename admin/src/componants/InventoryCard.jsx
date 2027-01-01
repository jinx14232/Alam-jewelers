import { formatDate, displayAvailabilityText } from "../../../shared/untilities";
import { useState } from "react";

export default function InventoryCard({ item, isProduct, handleDelete, handleFeature, onAvailabilityChange, inFeature = false }) {
    const [availStatus, setAvailStatus] = useState('')

    function handleAvailability(e) {
        const value = e.target.value
        if (value && value != availStatus) {
            onAvailabilityChange(value)
        }
        setAvailStatus('')
    }
    return (
        <>
            <div>
                <div className="card">

                    <img src={item.image_url} className='cover' />
                    <div className="availability">{displayAvailabilityText[item.availability]}</div>

                    <div className="data">
                        <h3
                            className={isProduct ? '' : 'bar-name'}
                        >{item.name}</h3>

                        <div className="meta">Code: {item.code}</div>

                        {isProduct ?
                            <>

                                <p className="meta">
                                    Stones: {item.stoneNames || 'No Stones'}
                                </p>

                                <p className="meta">
                                    {item.audience} · {item.category}
                                </p>
                                <p className="meta">
                                    {item.metals}
                                </p>
                            </>
                            :
                            <>
                                <p className="meta">
                                    {item.metal} . {item.weight} {item.unit}
                                </p>
                                <p className="meta">
                                    {item.brand}
                                </p>
                            </>
                        }

                    </div>

                    <button className="product-action featured"
                        onClick={() => handleFeature(item, isProduct)}
                    >
                        {item.isFeatured ? 'Unmark Featured' : 'Mark Featured'}
                    </button>
                    {!inFeature &&
                        (
                            <>
                                <button className="product-action delete" onClick={() => handleDelete(item, isProduct)}>Delete</button>

                                <select onChange={handleAvailability} value={availStatus} className="product-action availability-status">
                                    <option value="">Availability</option>
                                    <option value="in_stock">In Stock</option>
                                    {isProduct ?
                                        <option value="made_to_order">Made To Order</option>
                                        :
                                        <option value="out_of_stock">Out Of Stock</option>
                                    }
                                </select>
                            </>
                        )
                    }

                </div>
                <p className='time'>{formatDate(item.time)}</p>
            </div>
        </>
    )
}