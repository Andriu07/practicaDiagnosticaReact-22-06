const CardProveedor = ({ proveedor }) => {
    return (
      <div className="card">
        <h3>{proveedor.nombre}</h3>
        <p>Teléfono: {proveedor.telefono}</p>
      </div>
    );
  };
  
  export default CardProveedor;