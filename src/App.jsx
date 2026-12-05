import "./App.css";
import Producto from "./Producto";
function App() {
  return (
    <>
      <header className="letrero">
        <nav className="menu">
          <a href="#catalogo">Catálogo</a>
          <a href="#pedido">Tu pedido</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <h1>Bodega Nodi</h1>
        <p className="horario">Abierto todos los días, de 7 a. m. a 10 p. m.</p>
      </header>

      <section className="reja">
        <p id="aviso">Hoy: <b>oferta</b> en leche</p>
      </section>

      <main className="contenido">
        <section id="catalogo" className="catalogo">
          <h2>Lo que hay hoy</h2>
          <div className="estante">
            <Producto foto="🍊" nombre="Naranja" categoria="frutas" precio="S/.2 soles" oferta={true}/>
            <Producto foto="🍞" nombre="Pan" categoria="Panadería" precio="S/ 0.50"/>
            <Producto foto="🥛" nombre="Leche" categoria="Lácteos" precio="S/1.00"/>
            <Producto foto="🍊" nombre="Naranja" categoria="frutas" precio="S/.2 soles"/>
            <Producto foto="🍊" nombre="Naranja" categoria="frutas" precio="S/.2 soles"/>
            <article className="producto">
              <span className="foto">🍚</span>
              <h3>Arroz</h3>
              <p className="categoria">Abarrotes</p>
              <p className="precio">S/ 3.80</p>
            </article>
            <article className="producto">
              <span className="foto">🧂</span>
              <h3>Azúcar</h3>
              <p className="categoria">Abarrotes</p>
              <p className="precio">S/ 3.50</p>
            </article>
            <article className="producto">
              <span className="foto">🥚</span>
              <h3>Huevo</h3>
              <p className="categoria">Huevos</p>
              <p className="precio">S/ 0.60</p>
            </article>
            <article className="producto">
              <span className="foto">🫒</span>
              <h3>Aceite</h3>
              <p className="categoria">Abarrotes</p>
              <p className="precio">S/ 9.90</p>
            </article>
          </div>
        </section>

        <aside id="pedido" className="ticket">
          <h2>Tu pedido</h2>
          <p className="ayuda">Tu pedido aparecerá aquí.</p>
        </aside>
      </main>

      <footer id="contacto" className="pie">
        <p>Av. Los Programadores 123, Lima</p>
        <p>Pedidos por WhatsApp: 987 654 321</p>
      </footer>
    </>
  );
}

export default App;
