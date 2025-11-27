import React, { useState } from 'react';
import "./Nosotros.css";

const data = [
  {
    title: " Quienes Somos",
    content: ["Asemelec S.A.S. es una empresa orgullosamente colombiana, creada en el año 2017, ubicada en la ciudad de Bogotá. Encaminada en ofrecer un servicio de confianza a nuestros clientes y esto hace que trabajemos a diario para conseguir nuestro proposito.  Tenemos presencia en el mercado con personal calificado que garantiza su mejor desempeño en sistemas de distribución eléctrico, sistemas de respaldo mantenimiento y reparacion de equipos y todo lo relacionado con el sector eléctrico."]
  },
  {
    title: "Mision",
    content: ["Ofrecer tranquilidad y confianza entregando valor agregado que garantice la permanencia de nuestros clientes y que vean a nuestra compañía como su primera opción de servicio. Somos generadores de valor."]
  },
  {
    title: "Vision",
    content: ["Consagrarnos en el año 2035 como una empresa pionera en el mantenimiento y monteje de tableros eléctricos, transformadores, bancos de condensadores, transferencias automáticas, subestaciones y grupos electrógenos."]
  },
  {
    title: "Objetivos Generales",
    content: ["ASEMELEC S.A.S. suministra una solucíon integral a sus clientes ofreciendo el servicio en el sector eléctrico y electromecánico por la calidad, desempeño y cumplimiento de los proyectos ejecutados, ademas de ofrecer agilidad, innovacion y aplicacion de las nuevas tecnologías de los sistemas eléctricos.  Todo lo relacionado con los accesorios para su correcto funcionamiento realizados con el conocimiento y profesionalismo"]
  },
  {
    title: "Valores Corporativos",
    content: ["BIENESTAR: Generar bienestar demostrando sensibilidad hacia nuestros colaboradores",
              "EXELENCIA: Ofrecer un servicio de alta calidad, trabajó en equipo e incorporar a todo el personal para desarrollar el mejor trabajo",
              "INTEGRIDAD: Ser Integros al desarrollar cada labor con disiplina y respeto"]
  }
];

function Nosotros() {
  const [activeIndexes, setActiveIndexes] = useState([]);

  const toggleAccordion = (index) => {
    setActiveIndexes(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index) // Si ya está abierto → ciérralo
        : [...prev, index] // Si está cerrado → ábrelo
    );
  };

  return (
    <section id='nosotros' className="nosotros">
      <h2>Nosotros</h2>
      <div className='accordion'>
        {data.map((item, index) => (
          <div className='item' key={index}>
            <h3 className='title'>
              <button
                className={`btn-nosotros ${activeIndexes.includes(index) ? "active-btn" : ""}`}
                onClick={() => toggleAccordion(index)}
              >
                {item.title}
              </button>
            </h3>

            <div className={`acordion-content ${activeIndexes.includes(index) ? "acordion_active" : ""}`}>
              {item.content.map((descr, d) =>(
              <div className='descripcion' key={d}>                
                <p>{descr}</p>
              </div>
              ))}
            </div>
          </div>
        ))}         
      </div>
    </section>
  );
}

export default Nosotros;
