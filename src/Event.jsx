import { useState } from 'react'
import './App.css'
import axios from 'axios';
import { useNavigate } from "react-router-dom"; 
import { useEffect } from "react";

function Event()
{
  return(
    <div>
      
      <Navigation/>
       <SelectedEvents />
      
    </div>
  )
}

function SelectedEvents() 
{
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch selected events
  const fetchEvents = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/selectedEvents");
      setEvents(response.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => 
  {
    fetchEvents();
  }, []);

  // Delete an event
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this event?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/selectedEvents/${id}`);
      setEvents(events.filter((v) => v._id !== id));
      alert("Event deleted successfully!");
    } catch (error) {
      console.error("Error deleting event:", error);
      alert("Failed to delete event.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center mt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (events.length === 0) {
    return <p className="text-center mt-10 text-gray-500">No selected events to show.</p>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-8 text-indigo-600">Selected Events</h1>

      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="min-w-full divide-y divide-gray-200 bg-white">
          <thead className="bg-indigo-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Image</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Title</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Date</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Location</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Description</th>
              <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {events.map((event) => (
              <tr key={event._id} className="hover:bg-indigo-50 transition-colors">
                <td className="px-4 py-3">
                  {event.image ? (
                    <img
                      src={`http://localhost:5000/uploads/${event.image}`}
                      alt={event.title}
                      className="h-20 w-24 object-cover rounded-lg shadow-sm"
                    />
                  ) : (
                    <span className="text-gray-400 italic">No Image</span>
                  )}
                </td>
                <td className="px-4 py-3 font-semibold">{event.title}</td>
                <td className="px-4 py-3">{event.date}</td>
                <td className="px-4 py-3">{event.location}</td>
                <td className="px-4 py-3">{event.description}</td>
                <td className="px-4 py-3 flex justify-center gap-2">
                  <button
                    onClick={() => handleDelete(event._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded shadow-md transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function NavigationBar()
{
  const AOB=[
    {id:"one",name3:"Home"},
    {id:"two",name3:"About"},
    {id:"three",name3:"Our Executives"},
    {id:"four",name3:"Activities"},
    {id:"five",name3:"Memorandum"},
    {id:"six",name3:"Donate"},
    {id:"seven",name3:"Contact"},
    {id:"eight",name3:"Login"},
    
    
  ];
}

function AddEvent()
{
  const[formdata,setFormdata]=useState({title:" ",date:" ",location:" ",description:" "});
  const[message,setMessage]=useState();
  return(
    <div>
      <h1 className="text-3xl font-bold text-center text-blue-500">Add New Event</h1>
      <form>
        <input type="text" name="Title"  className="border border-gray-500 rounded-2xl mt-10 ml-5" /> 
        <input type="date" name="Date"   className="border border-gray-500 rounded-2xl mt-10 ml-5"/>
        <input type="text" name="Location"  className="border border-gray-500 rounded-2xl mt-10 ml-5" />
        <input type="text" name="Description"  className="border border-gray-500 rounded-2xl mt-10 ml-5"/>
        <button type="submit" className="border border-gray-500 rounded-2xl mt-10 ml-20">Submit Button</button>
      </form>
    </div>
  )
}

function Navigation()
{ 
  const navigate = useNavigate();
  const[ok,setOk]=useState(false);
  const AOB=[
    {id:'one',name:'HOME'},
    {id:'two',name:'SIGNUP'},
    {id:'three',name:'NEWEVENT'},
    {id:'four',name:'EVENTLIST'},
    {id:'five',name:'USERLIST'},
  ];
  const handleclick=(v)=>
  {
    if(v.id==='two')
    {
      setOk(true);
    }
    else
    {
      if(v.id==='three')
      {
        navigate("/practice");
      }
      if(v.id==='one')
      {
        navigate("/");
      }
      if(v.id==='four')
      {
        navigate("/practicess");
      }
      if(v.id==='five')
      {
        navigate("/show");
      }
    }
  }
  const [forms, setForms] = useState({
    Email:"",
    Password:"",
  });

  const handleChanges = (e) => {
    setForms({ ...forms, [e.target.name]: e.target.value });
  };

  const handleSubmits = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/newusers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(forms),   
      });

      if (response.ok) {
        const data = await response.json();
        alert("User saved successfully!");  
        console.log("Server response:", data);
        setForms({Email:"",Password:""});
      } 
      else 
        {
        const errorData = await response.json(); 
        alert("Failed to save user: " + errorData.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to save user: Network error");
    }
    getstudents();
  };
  
  
  return(
    <div>
    <div className="relative bg-white shadow-md">
    <div className="flex items-center justify-between px-4 md:px-16 py-[2%] w-full">
      <div className="flex items-center">
      <h1 className="font-bold text-4xl text-purple-500 text-center">Admin Section</h1>
      </div>
      {AOB.map((v,i)=>
      (
        <a key={i}
        onClick={(e)=>{
          e.preventDefault();
          handleclick(v)
        }
        } 
        className={`px-4 py-2 rounded transition duration-200
        ${v.id==='one'?'bg-green-300':v.id==='three'?'bg-blue-200':'text-gray-900'}`}>
          {v.name}
        </a>
      ))}
    </div>
    
      
    </div>
<div className="border border-gray-300 rounded-xl w-[40%] ml-[30%] mt-20">
    {ok && (
      <div>
        <form onSubmit={handleSubmits}>
          <h1 className="text-blue-500 font-bold text-4xl text-center p-5">New User Registration</h1>
        <p className="text-gray-500 pl-[44%] font-bold text-xl">Email</p>
        <input
          type="text"
          name="Email"
          value={forms.Email}
          className="border border-gray-400 rounded-xl p-3 ml-[30%] mb-5"
          onChange={handleChanges}
          required
        />
        <p className="text-gray-500 pl-[42%] font-bold text-xl">Password</p>
        <input
          type="text"
          name="Password"
          value={forms.Password}
          className="border border-gray-400 rounded-xl p-3 ml-[30%]"
          onChange={handleChanges}
          required
        />
        <br/>

           
        <br></br>
        <button type="submit" className="bg-green-500 border border-gray-200 p-3 mt-5 ml-[31%] mb-5 text-bold text-white font-bold text-xl px-[13%]">
          Save
        </button>
        <br></br>
        <button onClick={()=>setOk(false)}
        className="bg-gray-500 border border-gray-200 p-3 mt-5  mb-5 text-bold text-white font-bold text-xl px-5 ml-[40%]"
        >close
        </button>
      </form>
      
      
      </div>
    )}
    </div>

    </div>
    
  )

}


function Studentdata() 
{
  const [forms, setForms] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
  });

  const[students,setStudents]=useState([]);
  
  const getstudents=async()=>
  {
    const r=await axios.get("http://localhost:5000/api/students");
    setStudents(r.data);
  };
  getstudents();

  const handleChanges = (e) => {
    setForms({ ...forms, [e.target.name]: e.target.value });
  };

  const handleSubmits = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(forms),   
      });

      if (response.ok) {
        const data = await response.json();
        alert("User saved successfully!");  
        console.log("Server response:", data);
        setForms({title: "", date: "" ,location:"",description:""});
      } 
      else 
        {
        const errorData = await response.json(); 
        alert("Failed to save user: " + errorData.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to save user: Network error");
    }
    getstudents();
  };
  

  return (
    <div>
      <form onSubmit={handleSubmits}>
        <p>Title</p>
        <input
          type="text"
          name="title"
          value={forms.title}
          className="border border-gray-400"
          onChange={handleChanges}
          required
        />
        <p>Date</p>
        <input
          type="text"
          name="date"
          value={forms.date}
          className="border border-gray-400"
          onChange={handleChanges}
          required
        />
        <br/>

           <p>Location</p>
        <input
          type="text"
          name="location"
          value={forms.location}
          className="border border-gray-400"
          onChange={handleChanges}
          required
        />
        <br/>

           <p>Description</p>
        <input
          type="text"
          name="description"
          value={forms.description}
          className="border border-gray-400"
          onChange={handleChanges}
          required
        />
        <br/>
        <button type="submit">Saving</button>
      </form>
      <table className="w-full border-collapse">
        <thead>
          <tr className="ng-gray-200 text-left">
            <th className="p-2 border">
              Title
            </th>
             <th className="p-2 border">
              Date
            </th>
               <th className="p-2 border">
                 Location
            </th>

            <th className="p-2 border">
                 Description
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
                {i.title}
              </td>      
              <td className="p-2 border">
                {i.date}
              </td>
                  <td className="p-2 border">
                {i.location}
              </td>
                  <td className="p-2 border">
                {i.description}
              </td>
              <td className="p-2 border text-center -x-2">
                    <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded mx-3"> 
                      Edit
                    </button>


                     <button className="bg-red-400 hover:bg-red-500 text-white px-4 py-1 rounded"> 
                      Delete
                    </button>
                </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Event
