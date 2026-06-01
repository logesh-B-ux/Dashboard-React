import React from 'react'

function DashBoard() {
  return (
    <div>
        <div className='nav'>
          <h2>Hello Loki<i class="bi bi-person-raised-hand"></i></h2>
          <div className='details'>
            <div className='members'>
              <i class="bi bi-person-circle"></i>
              <p>Total Customers</p>
              <h1>5,423</h1>
              
            </div>
            <div className='members'>
              <i class="bi bi-people-fill"></i>
               <p>Members</p>
                <h1>1,893</h1>
             
               
            </div>
            <div className='members'>
              <i class="bi bi-cast"></i>
              <p>Active Now</p>
              <h1>189</h1>
            </div>
            <div className='members'>
              <i class="bi bi-boxes"></i>
              <p>Total Products</p>
              <h1>250</h1>
            </div>
          </div>
          
        </div>
        <div className='customers'>
            <h1>All Customers</h1>
            <div>
               <table>
                  <thead>
                      <tr>
                        <th>Customer Name</th>
                        <th>Company</th>
                        <th>Phone Number</th>
                        <th>Email</th>
                        <th>Country</th>
                        <th>Status</th>
                      </tr>
                  </thead>
                  <tbody>
                     <tr>
                        <td>Harish</td>
                        <td>Railways</td>
                        <td>8976543218</td>
                        <td>harish99@gmail.com</td>
                        <td>India</td>
                        <td><button className='active'>Active</button></td>
                     </tr>
                     <tr>
                        <td>Aravindh</td>
                        <td>Government Job</td>
                        <td>8976543990</td>
                        <td>aravindh99@gmail.com</td>
                        <td>India</td>
                        <td><button className='active'>Active</button></td>
                     </tr>
                     <tr>
                        <td>Jayamurugan</td>
                        <td>IT</td>
                        <td>7418654321</td>
                        <td>Jai99@gmail.com</td>
                        <td>India</td>
                        <td><button className='active'>Active</button></td>
                     </tr>
                     <tr>
                        <td>Kishore</td>
                        <td>Travels</td>
                        <td>994454321</td>
                        <td>kishore99@gmail.com</td>
                        <td>India</td>
                        <td><button className='inactive'>Inactive</button></td>
                     </tr>
                     <tr>
                        <td>Gokul Raj</td>
                        <td>IT</td>
                        <td>809054321</td>
                        <td>gokul99@gmail.com</td>
                        <td>India</td>
                        <td><button className='inactive'>Inactive</button></td>
                     </tr>
                     <tr>
                        <td>Mukhil</td>
                        <td>IT</td>
                        <td>744554321</td>
                        <td>mukhil99@gmail.com</td>
                        <td>India</td>
                        <td><button className='inactive'>Inactive</button></td>
                     </tr>
                  </tbody>
               </table>
            </div>
        </div>
    </div>
  )
}

export default DashBoard