import {Link} from "react-router-dom";

function AboutPage() {
  return <>

    <Link to={'/'}>
      <button>Return to Home</button>
    </Link>

    <div>About Page</div>;
    <img src='public/bicycle.png'
         alt='bycicle'
         style={{width: '220px'}}/>
    </>
}

export default AboutPage;
