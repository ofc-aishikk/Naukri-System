import React, { useEffect, useState } from 'react'   //reat hoooks(useEffect,useState).

import * as api from "./api/employee_api";        //emp component
import { useNavigate, useParams } from 'react-router-dom';
const ReadEmp = () => {
const navigator = useNavigate();

  const { id } = useParams();
  //variable initialization
  const [empData, setEmpData] = useState([]); //obj initialization
  const getData = async () => {
  const empdata = await api.getEmployeeApi();
    //set data to empData
    setEmpData(empdata.data);
  };
  //page load call api
  useEffect(() => {
    //call
    getData();
  }, [])
  console.log('data should be:', empData);

  function updateEmployee(id) {
    navigator('/edit-employee/'+id);
  }
  function deleteEmployee(id){
    if(id){
         api.deleteEmployee(id).then((response) =>{
                  console.log(response.data);
                  navigator('/jobseek');
                  getData();
              });
         }
       }

  return (
    <div>Read Employee
      <table>
        <thead>
          <tr class="table-headers">
            <th>Id</th>
            <th>emp_Id</th>
            <th>first_Name</th>
            <th>last_Name</th>
            <th>email_Id</th>
          </tr>
        </thead>
        <tbody>
          {empData.map((data, index) => (
            <tr>
              <td>{data.id}</td>
              <td>{data.empId}</td>
              <td>{data.firstName}</td>
              <td>{data.lastName}</td>
              <td>{data.emailId}</td>
              <td>
                <button className="btn btn-info" onClick={() => updateEmployee(data.id)}>Update</button>
                <button
                  className="btn btn-danger ml-2"
                  onClick={() => deleteEmployee(data.id)} // Delete employee
                >
                  Delete
                </button>
              </td>
            </tr>
          ))

          }

        </tbody>
      </table>
    </div>
  )
}

export default ReadEmp