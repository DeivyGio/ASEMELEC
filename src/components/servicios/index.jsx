
import React, { useEffect, useState } from 'react'
import './servicios.css';
import asesoria from "./fotos/asesoria.webp";
import instalacion from "./fotos/mantenimiento-preventivo.webp";
import electrico from "./fotos/mantenimiento-electrico.webp";
import acomedida from "./fotos/img-nota-mantenimiento-electrico-industrialjpg.webp";
import mantenimiento from "./fotos/mantenimiento.webp";
import trabajo from "./fotos/trabajo.webp";
import cabinas from "./fotos/cabinas-acusticas.webp";
import carga from "./fotos/banco-de-carga-2.webp";
import analisis from "./fotos/analisis.webp";
import next from "../Images/next.webp";
import prev from "../Images/prev.webp";

 const images =[
    { src: asesoria,
      descripcion: "Asesorias"
    },
    { src: instalacion,
      descripcion: "Instalacion y Mantenimiento de Subestaciones Electricas"
    },
    { src: electrico,
      descripcion:"Sistemas Integrales de distribuicion electrica para el sector comercial y residencial"
    },
    { src: acomedida,
      descripcion:"Instalacion de sistemas portacables, ductos, bandejas, canaletas y canalizaciones"
    },
    { src: mantenimiento,
      descripcion:"Suministro e instalacion de transferencias automaticas y tableros electronicos"
    },
    { src: trabajo,
      descripcion:"Suministro, alquiler, mantenimientos correctivos, preventivos, repuestos, soporte tecnico para grupos electrogenos desde 5Kva hasta 2500 Kva"
    },
    { src: analisis,
      descripcion:"Analisis de cargabilidad y calidad de energia"
    },
    { src: carga,
      descripcion:"Alquiler Banco de carga Resistivo de 5Kw a 2000Kw"
    },
    { src: cabinas,
      descripcion:"Cabinas acusticas para uso interior y exterior. Insonorizacion de cuartos"
    }
  ];


function Servicios() {
 
  //variables y Estados
  const [imagenActual, setImagenActual] = useState(0);
  const cantidad = images.length;
  const [pantalla, setPantalla] = useState(2) ;

  // El numero mas pequeño es 9 porque son la cantidad de imagenes que hay
  useEffect(() =>{
    if (window.innerWidth < 860) setPantalla(9);
    else if (window.innerWidth < 1200) setPantalla(10);
    else if (window.innerWidth < 1730) setPantalla(11);
    else setPantalla(13)
  })
  
  //funcines de los botones
  const nextSlide = () => { 
    if (imagenActual < cantidad - 1) setImagenActual(imagenActual + 1)};
  const prevSlide = () =>  { if((imagenActual + 1) > 1) setImagenActual(imagenActual - 1)};


  return (
    <section className='contenedor-carrucel' id='servicios'>
      <div className='servicio'>
        <h2>Nuestros Servicios</h2> 

        <div className='slider-servicios'> 
          <div className='container-imagen'
          style={{
              transform: `translateX(-${imagenActual * (100 / pantalla)}%)`, // mueve el carrusel
              transition: "transform 0.5s ease", 
            }}>
            {images.map((img, i) =>( 
              <div className='slide-servicios' key={i}>
            
            <img 
              src={img.src}
              alt={img.descripcion}
              className='photo'
            />
            <div className='contenido'>
              <p>{img.descripcion}</p>
            </div>
          </div>
          ))}
          </div>
        </div>  

        {/*indicadores*/}
          <div className='indicadores'>
            {Array.from({ length: Math.ceil(cantidad)}).map(( _ ,i) => (
              <button
                key={i}
                onClick={() => setImagenActual(i)}
                className={`dot ${ i === imagenActual ? "active" : ""}`}
                ></button>
            ))}
          </div>

      {/*Botones*/}
        <div className='buttons'>
          <button 
            onClick={prevSlide}
            className='btn btn-prev'>
              <img src={prev} alt="prev" />
            </button>
          <button 
            onClick={nextSlide}
            className='btn btn-next'>
              <img src={next} alt="next" />
            </button>
        </div>  

        
      </div>
    </section>
  )
}

export default Servicios