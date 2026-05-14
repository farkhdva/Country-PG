import { useState } from 'react'
import { UseFetch } from './hooks/UseFetch'

function App() {
 
  const { dataBase, isPending, error } = UseFetch('https://restcountries.com/v3.1/region/europe')
  console.log(dataBase);
  
  return (
  <div className='cards'>
      {dataBase && dataBase.map((item)=>{
      return (
        <div key={item.name.common} className='card'>
          <img src={item.flags.png} alt="" />
          <h2>Name: {item.name.common}</h2>
          <p>{item.continents[0]}</p>
          <p>{}</p>
        </div>
      )
    })}
  </div>
  )
}

export default App
