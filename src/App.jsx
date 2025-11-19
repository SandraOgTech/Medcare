import "./App.css";
import Paragraph from "./Components/paragragh";
import Assessment from "./components/Buttons/Assessment";
import Ai from "./components/Buttons/Ai";
import Cards from "./components/Cards"
import Cards2 from "./components/Cards2"



function App() {
return(
  <>
  <div className="max-w-5xl mx-auto px-4">
<Paragraph />
<Assessment />
<Ai />
<Cards />
<Cards2 />


  </div>

</>
)
}

export default App;
