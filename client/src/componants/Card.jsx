import { titleCase } from '../Utility.js'
import { Link } from 'react-router-dom';
import { displayAvailabilityText } from '../../../shared/untilities.js'

function Card({ product, link, bar = false }) {

    return (

        <Link className="card" to={link}>

            <img src={product.image_url} alt={product.name} className='cover' />
            <div className="availability">{displayAvailabilityText[product.availability]}</div>

            <div className="data">
                <h3 className={bar ? 'bar-name' : ''}>{titleCase(product.name)}</h3>
                {
                    bar
                        ? <div className="meta">{product.brand} . {product.weight} {product.unit}</div>
                        : <>
                            {product.stoneNames && <div className="meta">Stones:  {product.stoneNames}</div>
                            }
                            <div className="meta">{product.gender} . {product.category}</div>

                        </>

                }
            </div>
        </Link>
    )
}

export default Card
