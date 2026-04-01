import './App.css'
import ProductCart from './component/productCart'
import SuperProduct from './component/supperProduct'

function App() {
  return (
    <div className="w-full h-screen bg-blue-200 flex">

      {/* Left Color Bar */}
      
        <div className="w-[600px] h-[900px] bg-gray-800 ml-2 flex justify-around items-center">
        <div className="w-[75px] h-[75px] bg-yellow-500"></div>
        <div className="w-[75px] h-[75px] bg-red-700"></div>
        <div className="w-[75px] h-[75px] bg-green-500"></div>
        <div className="w-[75px] h-[75px] bg-purple-500"></div>
        <div className="w-[75px] h-[75px] bg-pink-500"></div>
        <div className="w-[75px] h-[75px] bg-orange-500"></div>
      </div>

      {/* Main Black Area */}
      
      

    </div>
  )
}

export default App
