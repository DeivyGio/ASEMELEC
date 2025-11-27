import { useState } from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import Servicios from './components/servicios'
import Nosotros from './components/Nosotros'
import Productos from './components/Productos'
import Marcas from './components/Marcas'
import Footer from './components/Footer/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='pagina'>
    <Header/>
    <Banner/>    
    <Servicios/>  
    <Nosotros/>
    <Productos/>
    <Marcas/>
    <Footer/> 
    </div>
  )
}

export default App
