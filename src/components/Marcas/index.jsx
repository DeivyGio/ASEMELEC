
import React, { useEffect, useState } from 'react'
import "./Marcas.css"
import abb from "./marcas/ABB_logo.svg.png";
import cat from "./marcas/cat-logo.png"
import comap from "./marcas/comaplogo.webp"
import cummins from "./marcas/cummins-marine-logo.png"
import dse from "./marcas/DEEPSEA-logo.png"
import leroy from "./marcas/leroy-somer-green.webp"
import faw from "./marcas/faw-logo.png"
import lister from "./marcas/lister-petter-h-logo.webp"
import lselectric from "./marcas/LSElectric_CI.webp"
import marathon from "./marcas/marathon-logo.webp"
import perkins from "./marcas/Perkins-Logo.svg.webp"
import schneider from "./marcas/Schneider-Electric-logo.png"
import siemens from "./marcas/Logo-Siemens.webp"
import stamford from "./marcas/Stamford-Logo.png"

//array de logos
const productos = [
  abb, cat, comap, lister, cummins,
  lselectric, faw, leroy, marathon, dse, perkins, schneider, siemens, stamford
];

export default function Marcas() {
  return (
    <section className="marcas-section">
      <h2>Marcas</h2>
      <div className="slider">
        <div className="slide-track">
          {productos.concat(productos).map((logo, i) => (
            <div className="slide" key={i}>
              <img src={logo} alt={`Logo ${i}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}