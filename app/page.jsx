import Banner from "../components/Banner";


export default function Home() {
  return (
    <main>

      <Banner />

      <div className="mt-6 flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold flex justify-center">Bienvenido a la Fábrica de Hidrógeno</h2>
        <p className="text-gray-600 text-center">Explora nuestra línea de producción de hidrógeno y descubre cómo estamos revolucionando la energía limpia.</p>
      </div>

      <div className="mt-10 flex justify-center gap-10">
        <a href="/Linea_H2" className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">Ver Línea de Producción</a>
      </div> 

    </main>
  );
}
