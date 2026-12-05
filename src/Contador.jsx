import { useState } from "react";
function Contador(){
    //crear variable cantidad y el método que va a cambiar la variable (setCantidad)
    const [cantidad, setCantidad] = useState(0);
    return(
        <div>   
            <button onClick={() => setCantidad(cantidad + 1)}>+</button>
            {/*<button onClick = {()=>{cantidad > 0 ? setCantidad(cantidad - 1) :cantidad }}>-</button>*/}
            <button onClick = {() =>{
                if(cantidad > 0){
                    setCantidad(cantidad - 1);
                }
            }}>-</button>
            <p>Cantidad: {cantidad}</p>
        </div>
    )
}
export default Contador;