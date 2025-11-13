import { useState } from 'react';
import './App.css'

function ListaProduktow({nazwa, kupiony}) {
    
  const [jestKupiony, setJestKupiony] = useState(kupiony)


  function kupujProdukty(){
    console.log("ugabuga na " + !jestKupiony)
    setJestKupiony(!jestKupiony);
  }

    return ((
        <div className="lista-produktow">
            <ul>
                <li onClick={kupujProdukty}>{jestKupiony ? <p className="kupiony-produkt">{nazwa}</p> : <p>{nazwa}</p>}</li> <button>USUŃ</button>
            </ul>
        </div>
    ))
}

export default ListaProduktow