import React from 'react'

function Navbar() {
  return (
    <div>
        <h1>DASHBOARD</h1>
        <div className='container'>
             <a href="">
                 <i className="bi bi-bag-dash"></i>DashBoard</a>
             <a href="">
                 <i className="bi bi-box"></i>Product</a>
             <a href="">
                  <i className="bi bi-person-bounding-box"></i>Customers</a>
             <a href="">
                  <i className="bi bi-bank"></i>Income</a>
             <a href="">
                  <i className="bi bi-caret-up-fill"></i>Promote</a>
             <a href="">
                  <i className="bi bi-info-circle"></i>Help</a>
        </div>
    </div>
  )
}

export default Navbar