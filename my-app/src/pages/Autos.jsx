import { Link } from "react-router-dom";

const autos = [
  { id: 1, nombre: "Delorean DMC", imagen: "/Delorean.jpg" },
  { id: 2, nombre: "Toyota trueno", imagen: "/highxtar-toyoya-.jpg" },
  { id: 3, nombre: "RX-7", imagen: "/rx7.jpg" },
  { id: 4, nombre: "PT cruiser", imagen: "/cruiser.jpg" },
  { id: 5, nombre: "Nissan S13 Silvia", imagen: "/s13.webp" },
  { id: 6, nombre: "Ford Probe", imagen: "probe.webp" }
];

export default function Autos() {
  return (
    <div className="container py-5 text-center">
      <h2 className="mb-4 text-white">Listado de Autos</h2>
      <p className="text-white">Consulta nuestro catálogo completo.</p>

      <div className="d-flex flex-wrap justify-content-center">
        {autos.map((auto) => (
          <div
            key={auto.id}
            className="card m-3"
            style={{ width: "18rem" }}
          >
            <img
              src={auto.imagen}
              className="card-img-top"
              alt={auto.nombre}
            />

            <div className="card-body">
              <h5 className="card-title">{auto.nombre}</h5>

              <Link to={`/auto/${auto.id}`} className="btn btn-primary">
                Más información
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
