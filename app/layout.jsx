import {  Poppins } from "next/font/google";
import "./globals.css";
import Link from 'next/link';


const poppinsFont = Poppins({
subsets: ['latin'],
weight: ['400', '700'], // Seleccionamos los pesos que necesitamos
variable: '--font-poppins', // Opcional: para usarla con CSS

});



// };

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${poppinsFont.className} h-full antialiased`}
    >
      <body className={`${poppinsFont.className} bg-gray-100 flex h-screen`}>
        {/* BARRA LATERAL (Sidebar) - Siempre visible */}
        <nav className="w-64 bg-slate-900 text-white p-6 flex flex-col gap-4">
          <h2 className="text-2xl font-bold mb-8 text-blue-400">⚛️
            H2-Vitoria </h2>

          {/* Usamos <Link> para navegación instantánea */}
          <Link href="/" className="hover:text-blue-300 transition">Inicio</Link>
          <Link href="/Linea_H2" className="hover:text-blue-300 transition">Línea H2</Link>
          <Link href="/seguridad" className="hover:text-blue-300 transition">Seguridad</Link>
          <div className="mt-auto text-xs text-slate-500">
            Planta Vitoria-Gasteiz v2.0
          </div>
        </nav>


        {/* CONTENIDO DINÁMICO - Aquí es donde cambian las "salas" */}
        <main className="flex-1 p-10 overflow-y-auto">
          {/* children es la página en cuestión que utilice este layout*/}
          {children}
        </main>
      </body>


    </html>
  );
}
