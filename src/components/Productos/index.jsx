import React from 'react';
import "./productos.css";
import tablero from "../Images/Tablero.webp";
import cabina from "../Images/Cabina.webp";
import planta from "../Images/plantaElectrica.webp";

function Productos() {
  return (
    <section id='productos'>
      <h2>Nuestros Productos</h2>
      <div className='estante'>
        <div className='producto'>
            <p className='titulo'><strong>TABLEROS </strong>
            ELÉCTRICOS Y BANCOS DE CARGA RESISTIVOS</p>
            <img src={tablero} alt="tablero" className='imagen'/>
        </div>
        <div className='producto'>
            <p className='titulo'><strong>CABINAS </strong>INSONORIZADAS</p>
            <img src={cabina} alt="CABINA" className='imagen'/>
        </div>
        <div className='producto'>
            <p className='titulo'><strong>PLANTAS </strong>ELÉCTRICÁS</p>
            <img src={planta} alt="tablero" className='imagen'/>
        </div>
      </div>
    </section>
    
  
  )
}

export default Productos