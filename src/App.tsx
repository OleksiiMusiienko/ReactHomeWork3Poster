
import Film from "./components/film.tsx";
import Poster from "./components/poster.tsx"

import './App.css'

function App() {

  return (
   <div id="mainDiv">
    <Poster/>
    <Film title = "Парфюмер. История одного убийцы" name = "Том Тыквер" year = "2006" studio = "DreamWorks Pictures" posterUrl = "https://upload.wikimedia.org/wikipedia/ru/thumb/d/dd/Das-Parfume.jpg/330px-Das-Parfume.jpg" />
   </div>
  )
}

export default App
