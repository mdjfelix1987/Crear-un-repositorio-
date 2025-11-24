import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Home() {

  const backgroundStyle = {
    backgroundImage: "url('/Fondo.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    paddingTop: "30px"
  };

  return (
    <div style={backgroundStyle}>
      <div className="container text-center">

        <h2 className="text-white mb-4">Gober Motors Company</h2>

        <div className="row justify-content-center">

          <div className="card m-2" style={{ width: "18rem" }}>
            <img src="/Delorean.jpg" className="card-img-top" alt="Auto 1" />
            <div className="card-body">
              <h5 className="card-title">Delorean 1998</h5>
              <p className="card-text">Una Hermosa maquina retro con puertas alas de gaviota</p>
              <Link to="/auto/1" className="btn btn-primary">Mas información</Link>
            </div>
          </div>

          <div className="card m-2" style={{ width: "18rem" }}>
            <img src="/highxtar-toyoya-.jpg" className="card-img-top" alt="Auto 2" />
            <div className="card-body">
              <h5 className="card-title">Toyota AE86 Trueno</h5>
              <p className="card-text">Un auto perfecto para desafiar las bajadas de montaña a toda velocidad</p>
              <Link to="/auto/2" className="btn btn-primary">Mas información</Link>
            </div>
          </div>

          <div className="card m-2" style={{ width: "18rem" }}>
            <img src="/rx7.jpg" className="card-img-top" alt="Auto 3" />
            <div className="card-body">
              <h5 className="card-title">Mazda Rx-7 FD</h5>
              <p className="card-text">Auto con diseño impresionante con su diseño clasico encanta a todo el mundo</p>
              <Link to="/auto/3" className="btn btn-primary">Mas informacion</Link>
            </div>
          </div>

          <div className="card m-2" style={{ width: "18rem" }}>
            <img src="/cruiser.jpg" className="card-img-top" alt="Auto 4" />
            <div className="card-body">
              <h5 className="card-title">Crysler PT cruiser</h5>
              <p className="card-text">Auto con un diseño retro hermoso </p>
              <Link to="/auto/4" className="btn btn-primary">Mas informacion</Link>
            </div>
          </div>

          <div className="card m-2" style={{ width: "18rem" }}>
            <img src="/s13.webp" className="card-img-top" alt="Auto 5" />
            <div className="card-body">
              <h5 className="card-title">Nissan Silvia s13</h5>
              <p className="card-text">Simplemente un auto hermoso que mas se puede decir.</p>
              <Link to="/auto/5" className="btn btn-primary">Mas informacion</Link>
            </div>
          </div>

          <div className="card m-2" style={{ width: "18rem" }}>
            <img src="/probe.webp" className="card-img-top" alt="Auto 6" />
            <div className="card-body">
              <h5 className="card-title">Ford Probe 1995</h5>
              <p className="card-text">Una maquina que salio resultado de una colaboracion rara</p>
              <Link to="/auto/6" className="btn btn-primary">Mas informacion</Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;
