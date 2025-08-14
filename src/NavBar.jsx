import React from 'react'

const NavBar = () => {
  return (
    <div>
      <table border={1} width={'100%'}>
         <tr>
          <td>
            <a href='/'> Home</a>
          </td>
          <td>
             <a href='/CreateEmp'> CreateEmp</a>
          </td>
          <td>
             <a href='/ReadEmp'>ReadEmp</a>
          </td>
           <td>
           <a href='/UpdateEmp'>UpdateEmp</a>
          </td>
          <td>
          <a href='/DeleteEmp'>DeleteEmp</a>
          </td>  
         </tr>
      </table>
    </div>
  )
}

export default NavBar