import React, { useEffect, useState } from 'react'
import './App.css'
import Menu from './Components/Menu'
import NewsGrid from './Components/NewsGrid'
function App() {
  const [items,setItems]=useState([])
  const [active,setActive]=useState(1)
  const [category,setCategory]=useState('general')
  useEffect(()=>{
    fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=76a9163ec1204e938bc7c06bcec7d360`)
    .then(res=>res.json())
    .then(data=>setItems(data.articles))
  },[category])

  return (
    <>
    <div className='App'>
      <h1 className='title'>See the Latest News</h1>
      <Menu active={active} setActive={setActive} category={category} setCategory={setCategory}/>
      <NewsGrid items={items}/>
      
      
    </div>
    </>
  )
}

export default App
