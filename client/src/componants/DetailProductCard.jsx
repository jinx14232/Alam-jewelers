import { Link } from 'react-router-dom';


export default function ({ product }) {

    return (
        <Link className="card" to={`/product/${product.id}`}>
            <img src={product.image_url} className='cover' />

            <div className="data">
                <h3>{product.name}</h3>

                <p className="meta">
                    Stones: {product.stoneNames || 'No Stones'}
                </p>

                <p className="meta">
                    {product.audience} · {product.category}
                </p>
                <p className="meta">
                    {product.metals}
                </p>

            </div>

        </Link>
    )
}