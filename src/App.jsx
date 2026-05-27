//crear un componente en react 

//function nombreComponente() {
import "./App.css"
import Header from "./Header"
import Pelicula from "./Pelicula"
import Footer from "./Footer"

export default function App(){
  return(
<>
    <Header></Header>
    <h1>Plataforma de Películas</h1>
    <div className="peliculas-container">
    <Pelicula titulo="Avatar: Fuego y Cenizas" imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNs2HtTuhy3sNK1bz0npj4qzyOdIyWoUYzFw&s"></Pelicula>
    <Pelicula titulo="El Señor de los Anillos: El Retorno del Rey" imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-F0iTFOPjaoX5qB0OojOxnGCMpkUp7mOr-Q&s"></Pelicula>
    <Pelicula titulo="Spiderman Home Comming" imagen ="https://es.web.img3.acsta.net/c_310_420/pictures/17/06/19/14/01/130456.jpg"></Pelicula>
    </div>
    <Footer></Footer>
</>
  )
}


