import { useParams } from "react-router-dom";

const autos = [
  { id: 1, nombre: "DMC Delorean", imagen: "/Delorean.jpg" },
  { id: 2, nombre: "Toyota AE86 TRUENO", imagen: "/highxtar-toyoya-.jpg" },
  { id: 3, nombre: "Mazda RX-7 FD", imagen: "/rx7.jpg" },
  { id: 4, nombre: "Crysler PT cruiser", imagen: "/cruiser.jpg" },
  { id: 5, nombre: "Nissan Silvia S13", imagen: "/s13.webp" },
  { id: 6, nombre: "Ford Probe 1995", imagen: "/probe.webp"}
];

export default function AutoDetail() {
  const { id } = useParams();
  const auto = autos.find((a) => a.id === Number(id));

  if (!auto) {
    return <h2 className="text-white text-center mt-5">Auto no encontrado</h2>;
  }

  return (
    <div className="container text-center py-5 text-white">
      <h2>{auto.nombre}</h2>

      <img
        src={auto.imagen}
        alt={auto.nombre}
        style={{ width: "400px", borderRadius: "10px", marginTop: "20px" }}
      />

      <p className="mt-4">
        LaInformación detallada próximamente aguanten 
      </p>
    </div>
  );
}
