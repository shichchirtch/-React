import {Link} from "react-router-dom";
import {products} from "../data/data.js";

function ProductsPage() {
  return (<>

    <div>Products Page</div>
    ;

    <Link to={'/'}>
      <button>Return to Home</button>
    </Link>

    <ul className='ulproduct'>{products.map((product) => <li key={product.name}>
      <Link to={`/productsPage/${product.id}`}>
        <div className='cartpos'
        >
          {/*{product.name} {product.price} $*/}
          <img
              src={product.img}
              alt={product.name}
              style={{
                width: '100%',
                borderRadius: '8px',
                objectFit: 'cover',
              }}
          />
          <p style={{margin: '8px 0 0 0', fontWeight: 'bold', fontSize:'25px'}}>
            {product.name}
          </p>
          <p style={{margin: '4px 0', color: 'black', fontSize:'30px'}}>
            {product.price} $
          </p>
        </div>
      </Link>
    </li>)
    }
    </ul>

    {/*<img src='public/bookshelf.png'*/}
    {/*     alt='bookshelf'*/}
    {/*     style={{width: '220px'}}/>*/}
  </>)
}

export default ProductsPage;
