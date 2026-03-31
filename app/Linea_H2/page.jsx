import Tarjetas from "../../components/Tarjetas";
import Tiempo_V from "../../components/Tiempo_V"

export default function Linea_h2() {
    return (

        <main>
            <div className="bg-blue-100 top-0 p-6 rounded-lg mb-6 ">   
                <Tiempo_V  /> 
            </div>



            <div className="mb-6 flex flex-col items-center gap-4">
                <h2 className="text-2xl font-bold flex justify-center">Línea de Producción Hidrógeno</h2>
                <div>
                    <samp className="text-white font-semibold  bg-red-500 p-2 rounded-lg">
                        ALERTA: Ambiente humedo para probar (89% Humedad)</samp></div>
            </div>

            <div className="flex justify-center gap-10">

                <Tarjetas nombreBloque="Tanque Alfa" eficiencia="96%" />
                <Tarjetas nombreBloque="Tanque Beta" eficiencia="85 %" />
            </div>





        </main>

    )





}