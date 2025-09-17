
function MyComponent({ title, description, active = false }) {
  return (
    <div className={`tarjeta ${active ? 'activa' : ''}`}>
      <h1>{title}</h1>
      <p>{description}</p>
      {active && (
        <span className="badge">Destacado</span>
      )}
    </div>
  );
}

export default MyComponent