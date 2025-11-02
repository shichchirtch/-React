import {Link, useParams} from "react-router-dom";
import {products} from "../data/data.js";


function ProductDetails() {

    const { productId } = useParams();  // получаем окончанеи строки запроса !!!

    const currentTovar = products.find((p) => p.id === parseInt (productId, 10))
    console.log('Current Tovar', currentTovar)

  return (
    <div>
      <p>ProductDetails Page</p>

      <p>Product param: </p>

        <>

            <Link to={'/'}>
                <button>Return to Home</button>
            </Link>

            <div>
                {currentTovar ? (<><h1>Товар {currentTovar.name}</h1>

                        <h2>Price : {currentTovar.price} $</h2>

                        <img src={currentTovar.img}
                             alt={currentTovar.name}
                             style={{width: '220px'}}
                        /></>) :
                    (<p>Not Found</p>)}
            </div>


            {/*<img src='public/clothing.png'*/}
            {/*     alt='cloth'*/}
            {/*     style={{width: '220px'}}/>*/}
        </>
    </div>
  );
}

export default ProductDetails;
