import "./Header.css"
import reactLogo from '../Images/asemelogo.svg'
import { useRef, useState } from "react";
import Menu from '../Images/menu.webp';
import Cerrar from '../Images/cerrar.webp';


function Header({}) {
  const navRef = useRef(); 
  //funcion para verificar si el menu esta abierto
  const [menuAbierto, setMenuAbierto] = useState(false); 
  
  //funcion de menu mobile
  const showNavbar = () => {
    navRef.current.classList.toggle("responsive_nav");
    setMenuAbierto(!menuAbierto)
  }

  return (
    <header >
      <div className="logo">
        <a href="/#inicio">
             <img src={reactLogo} className="logo" alt="Asemelec logo" />
        </a>
      </div>   
      <div>  
        <nav ref={navRef}>           
          <a href="/#servicios" onClick={showNavbar}>Servicios</a>
          <a href="/#nosotros" onClick={showNavbar}>Nosotros</a>
          <a href="/#productos" onClick={showNavbar}>Productos</a>
          <a href="mailto:comercial@asemelec.com" target="_blank" onClick={showNavbar}>Contacto</a>
                                      
        </nav> 
        <button className="nav-btn" onClick={showNavbar}>
          <span>
            <img src={menuAbierto ? Cerrar : Menu} 
                 className="icono"
                 alt={menuAbierto ? "cerrar menu" : "Abrirmenu"} />
          </span>
        </button>   
      </div>   
      
    </header>
  )
}

export default Header