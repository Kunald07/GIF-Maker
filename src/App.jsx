import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/homePage"
import CollectionPage from "./pages/collectionPage"
import Navbar from "./components/Navbar"
import { ToastContainer } from 'react-toastify';


const App = () => {


  return (
    <div className='min-h-screen text-white w-full bg-gray-950'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/' element={<CollectionPage/>} />
      </Routes>

      <ToastContainer/>
    </div>
  )
}

export default App
