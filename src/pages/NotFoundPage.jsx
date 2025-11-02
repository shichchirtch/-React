import {useNavigate} from "react-router-dom";
import {useEffect} from "react";


function NotFoundPage() {

  const navigate = useNavigate()

  useEffect(()=> {
    const timer = setTimeout(()=>{navigate('/')}, 5000)

    return () => clearTimeout(timer);
      }, [navigate]

  )



  return (<div>NotFound Page

    <p>U will be returned to HomePage in 5 secunds</p>

  </div>)
}

export default NotFoundPage;
