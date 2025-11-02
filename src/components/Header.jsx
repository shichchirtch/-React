import {Link} from "react-router-dom";
import "../index.css";

function Header() {
  return (
    <div>
        <header className='header'>Header
        <ul className='ulheader'>
            <div style={{margin: '20px'}}>

                <Link to={'/about'}>
                    <button className='mybutton'>Go to About Page</button>
                </Link>
            </div>
            <div style={{margin: '20px'}}>
                <Link to={'/login'}>
                    <button className='mybutton'>Go to Login</button>
                </Link>
            </div>

            <div style={{margin: '20px'}}>
                <Link to={'/productsPage'}>
                    <button className='mybutton'>Go to List of Product</button>
                </Link>
            </div>

            <div style={{margin: '20px'}}>
                <Link to={'/product/1'}>
                    <button className='mybutton'>Go to Current Product</button>
                </Link>
            </div>

            <div style={{margin: '20px'}}>
                <Link to={'/searchpage'} state={{'q':'hallo'}}>
                    <button className='mybutton'>Search</button>
                </Link>
            </div>
        </ul>

        </header>
        <hr/>
    </div>
  );
}

export default Header;
