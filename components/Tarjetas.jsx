"use client"
import { useState } from "react"

export default function Tarjetas({ nombreBloque, eficiencia }) {
    const [presion, setPresion] = useState(0) 

   
    const aumentarPresion = () => {
        setPresion(presion + 50)
    }

   
    const colorPresion = presion > 700 ? "text-red-600" : "text-amber-300"

    return (
        <main className="flex">
            <div className="mr-10 bg-slate-900 p-4 rounded-lg">
                <h2 className="text-xl text-white">{nombreBloque}</h2>
                
                {/* Aplicamos el color dinámico aquí */}
                <p className={`text-4xl font-bold ${colorPresion}`}>
                    {presion} bares
                </p>
                
                <p className="text-sm text-slate-400">Eficiencia: {eficiencia}</p>  
                
                <button 
                    onClick={aumentarPresion} 
                    className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Aumentar Presión (+50)
                </button>

             
                {presion > 700 && (
                    <p className="text-red-500 text-xs mt-2 font-bold animate-pulse">
                        ¡PELIGRO: EXCESO DE PRESIÓN!
                    </p>
                )}
            </div>
        </main>
    )
}
