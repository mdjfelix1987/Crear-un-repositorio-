export default function Contacto() {
  return (
    <div className="container py-5 d-flex justify-content-center">
      <div className="w-75">

        <h2 className="text-center mb-4">Lugares para Contactarnos</h2>

        <table className="table table-striped table-bordered text-center mb-5">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Sucursal</th>
              <th scope="col">Ubicación</th>
              <th scope="col">Horario</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1</th>
              <td>Centro Histórico</td>
              <td>Av. Principal 123, Ciudad de México</td>
              <td>9:00 AM - 6:00 PM</td>
            </tr>
            <tr>
              <th scope="row">2</th>
              <td>Zona Norte</td>
              <td>Blvd. Reforma 456, Monterrey</td>
              <td>10:00 AM - 7:00 PM</td>
            </tr>
            <tr>
              <th scope="row">3</th>
              <td>Playa Dorada</td>
              <td>Calle Mar Azul 789, Cancún</td>
              <td>8:00 AM - 5:00 PM</td>
            </tr>
          </tbody>
        </table>

        <h2 className="text-center mb-4">Redes Sociales y Teléfonos</h2>

        <table className="table table-bordered table-striped text-center">
          <thead>
            <tr>
              <th scope="col">Plataforma</th>
              <th scope="col">Enlace / Usuario</th>
              <th scope="col">Teléfono</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Facebook</td>
              <td>/GoberMotorsMX</td>
              <td>+52 55 1234 5678</td>
            </tr>
            <tr>
              <td>Instagram</td>
              <td>@GoberMotorsmx</td>
              <td>+52 55 9876 5432</td>
            </tr>
            <tr>
              <td>Twitter</td>
              <td>@GoberMotorsMX</td>
              <td>+52 81 2222 1111</td>
            </tr>
            <tr>
              <td>YouTube</td>
              <td>Gober Motors Oficial</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>

      </div>
    </div>
  );
}
