//Rus
// 01. Пропишите в URL путь /searchpage?q=hello-world!
// 02. Получите значение параметра query string и отобразите его в <p>Search term: </p>
// 03. Создайте функцию, которая будет изменять значение параметра q в query string на то, что будет введено в input.


import {Link} from "react-router-dom";
import {useSearchParams, useLocation} from "react-router-dom";

function SearchPage() {


        const [searchParams, setSearchParams] = useSearchParams();
        const q = searchParams.get("q") || "";


    function updateSearch(newq){
    setSearchParams(newq ? {q:newq}:{})
    }

  return (
    <div>
      <h1>Search Results</h1>
      <h2>Search term: {q} </h2>

      {/* Поле ввода для изменения строки запроса */}
      <input type="text"
             value={q}
             placeholder='placeholder'
             onChange={(e) => updateSearch(e.target.value)}

      />



        <>

            <Link to={'/'}>
                <button>Return to Home</button>
            </Link>

            <img src='public/textbook.png'
                 alt='textbook'
                 style={{width: '220px'}}/>
        </>

    </div>
  );
}

export default SearchPage;
