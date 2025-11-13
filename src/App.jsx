
import { useState } from 'react';
import './App.css'
import ListaProduktow from './ListaProduktow';

// const daneProduktow = [
//   { id: 0, nazwa: "balon 67", kupiony: false },
//   { id: 1, nazwa: "balon 69", kupiony: false },
//   { id: 2, nazwa: "balon 88", kupiony: false },
//   { id: 3, nazwa: "balon 60", kupiony: false },
//   { id: 4, nazwa: "balon 420", kupiony: false },
// ];

function App() {

  const [nazwaProduktu, setNazwaProduktu] = useState("")
  const [daneProduktow, setDaneProduktow] = useState([
  { id: 0, nazwa: "balon 67", kupiony: false },
  { id: 1, nazwa: "balon 69", kupiony: false },
  { id: 2, nazwa: "balon 88", kupiony: false },
  { id: 3, nazwa: "balon 60", kupiony: false },
  { id: 4, nazwa: "balon 420", kupiony: false },
])

  setDaneProduktow([{id: Date.now(), nazwa: {nazwaProduktu}, kupiony: false}]),


  function dodajProdukt(){
    console.log(useState([]))
    useState([]).push(nazwaProduktu)
    
    console.log(useState([]))
  }

  function handleZmiana(event){
    // console.log("zmiana wartosci")
    // console.log(event)
    setNazwaProduktu(event.target.value)
  }

  return (
    <>
        <input type="text" onChange={(event) => handleZmiana(event)} />
        <input type="button" value="DODAJ" onClick={dodajProdukt()} />
      

<br /><br />
      <div className="lista-produktow">
        {useState([]).map((produkty) => (
          <ListaProduktow key={produkty.id} nazwa={produkty.nazwa} kupiony={produkty.kupiony} />
        ))}
      </div>
    </>
  )
}

export default App
