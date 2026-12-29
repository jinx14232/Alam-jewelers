import { Link } from 'react-router-dom';
import { displayAvailabilityText } from '../../../shared/untilities';

export default function ({ bar }) {


    return (
        <Link className="card" to={`/bar/${bar.id}`}>

            <img src={bar.image_url} className='cover' />
            <div className="availability">{displayAvailabilityText[bar.availability]}</div>

            <div className="data">
                <h3
                    className='bar-name'
                >{bar.name}</h3>

                <p className="meta">{bar.metal} . {bar.brand}</p>

            </div>

        </Link>
    )
}