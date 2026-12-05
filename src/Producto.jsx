function Producto({foto, nombre, categoria, precio, oferta}){
    return(
        <article className="producto">
              <span className="foto">{foto}</span>
              <h3>{nombre}</h3>
              <p className="categoria">{categoria}</p>
              <p className="precio">{precio}</p>
            </article>
    );
}

export default Producto;