import { useState } from 'react'
import './App.css'
import axios from 'axios';
import { useNavigate } from "react-router-dom"; 

function Show()
{
  const navigate = useNavigate();
  const closing=()=>
  {
    alert("go back");
    navigate("/event");
  }
    return(
        <div>
            <div className="flex">
           <h1 className="font-bold text-4xl text-purple-500 text-center pt-3 pb-3 pl-5">User List</h1> 
           <button
            onClick={closing} 
            className="bg-green-500 border border-gray-200 py-3 mt-5 mb-5 ml-[80%] px-5 text-white font-bold text-xl">
              Back
            </button>
            </div>
   
        <Listshow/>
        </div>
    )
}

function Listshow()
{ 
  
  
  const[students,setStudents]=useState([]);
  
  const getstudents=async()=>
  {
    const r=await axios.get("http://localhost:5000/api/newusers");
    setStudents(r.data);
  };
  getstudents();

  const handleDelete = async (id) => 
    {
    if (confirm("Are you sure to delete?")) 
      {
      await axios.delete(`${"http://localhost:5000/api/newusers"}/${id}`)
      getstudents();
      }
  };

  
  
  return(
    <div>
    <table className="w-full border-collapse">
        <thead>
          <tr className="ng-gray-200 text-left">
            <th className="p-2 border">
              Email
            </th>
             <th className="p-2 border">
              Password
            </th>
               
          </tr>
        </thead>
        <tbody>
          {students.map((i)=>
          
          (
            <tr 
            key={i._id}
            className="hover:bg-gray-200">
              <td className="p-2 border">
                {i.Email}
              </td>      
              <td className="p-2 border">
                {i.Password}
              </td>
              <td>
              <button className="bg-red-400 text-white px-3 py-1 rounded mx-3"
              onClick={() => handleDelete(i._id)}>
                  Delete
                </button>
              </td>
             
            </tr>
          ))}
        </tbody>
      </table>
     
      
      </div>
    )}
      
export default Show;