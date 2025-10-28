import "bootstrap/dist/css/bootstrap.min.css"

import NavBar from "./components/NavBar"

import Welcome from "./components/Welcome"
import AllTheBooks from "./components/AllTheBooks"
import Footer from "./components/Footer"

function App() {
  return (
    <>
      <NavBar />
      <Welcome />
      <AllTheBooks />
      <Footer />
    </>
  )
}

export default App
