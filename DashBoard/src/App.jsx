import './App.css'
import DashBoard from './DashBoard'
import Navbar from './Navbar'

function App() {

  return (
    <>
      <div className='whole'>
          <div className='w-30'><Navbar/></div>
          <div className='w-70'><DashBoard/></div>
      </div>
    </>
  )
}

export default App
