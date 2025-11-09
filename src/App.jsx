import Header from "./Components/Header"
import Entry from "./Components/Entry"
import './App.css'
import Data from "./data"
function App() {
  const data = Data.map((data) => {
    return(
      <Entry 
        id = {data.id}
        data = {data}
      />
  )})

  return (
    <>
    
      <Header />
      {data}
    </>
  )
}

export default App
