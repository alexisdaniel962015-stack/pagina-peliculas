import "./pelicula.css"
export default function Pelicula({ titulo, imagen }) {
  return (
    <div className="pelicula">
      <img src={imagen} alt={titulo} />
      <p>{titulo}</p>
    </div>
  )
}