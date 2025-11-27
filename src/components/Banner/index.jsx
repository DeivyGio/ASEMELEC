import React from 'react'
import "./Banner.css"

function Banner() {
  return (
    <div>
        <section className='banner' id='inicio'>
          <div className='contenedor'>
            <h1>Asemelec</h1>
            <p>Asesoria y Mantenimiento Eléctrico</p>
            <a href="https://wa.me/573004413771" target='_blank'>
            <button className='btn-what'>Contactanos</button>
            </a>
          </div>
        </section>
    </div>
  )
}

export default Banner