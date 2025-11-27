import React from 'react'
import "./Footer.css"
import Logo from "../Images/Asemelec.webp"

function Footer() {
  return (
    <footer>
      <div className='contenedor-footer'>
        <div className='contenedor-info'>
        <div className='contenedor-logo'>
          <img src={Logo} alt="logo-Asemeec" className='Logo-asemelec'/>
        </div>
        <div className='contenedor-datos'>
          <h4>CONTACTANOS</h4>
          <p><strong>Telefono : </strong>300 441 3771</p>
          <p><strong>Correo : </strong>comercial@asemelec.com</p>
          <p><strong>Direccion : </strong>Cra. 25 N° 63F-10</p>

        </div>        
      </div>
      <h6>© {new Date().getFullYear()} Asemelec. Todos los derechos
        reservados.</h6>
        </div>
    </footer>
  )
}

export default Footer