import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';
import { useNavigate } from "react-router-dom"; 
function Practice5()
{
  return(
    <div>
      <EventSection/>
      <br></br>
      <Studentdata/>
      
    </div>
  )
}

function EventSection()
{
  const navigate = useNavigate();
  const closing=()=>
  {
    alert("go back");
    navigate("/event");
  }
  return(
    <div className="flex">
      <h1 className="font-bold text-4xl text-purple-500 text-center pt-3 pl-5">New Event List</h1>
      <button
      onClick={closing} 
      className="bg-green-500 border border-gray-200 py-3 mt-5 mb-5 ml-[73%] px-5 text-white font-bold text-xl">Back</button>
    </div>
  )
}

function Studentdata() {
  const [savedEvents, setSavedEvents] = useState([]);
  const [selectedid, setSelectedid] = useState(null);
  const [show, setShow] = useState(false);
  const [students, setStudents] = useState([]);

  // Fetch saved events
  const getSavedEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/selectedEvents");
      setSavedEvents(res.data);
    } catch (err) {
      console.error("Error fetching saved events:", err);
    }
  };

  // Fetch students
  const getstudents = async () => {
    const r = await axios.get("http://localhost:5000/api/students");
    setStudents(r.data);
  };

  // Delete student
  const handleDelete = async (id) => {
    if (confirm("Are you sure to delete?")) {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      getstudents();
    }
  };

  // Select a student to show modal
  const addto = (i) => {
    setSelectedid({
      ...i,
      titleChecked: true,
      dateChecked: true,
      locationChecked: true,
      descriptionChecked: true,
      timeChecked: true,
      expectedAttendeesChecked: true,
      imageChecked: true, // ✅ include image checkbox
    });
    setShow(true);
  };

  useEffect(() => {
    getstudents();
    getSavedEvents();
  }, []);

  return (
    <div>
      {/* Students Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Location</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Time</th>
            <th className="p-2 border">Expected Attendees</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((i) => (
            <tr key={i._id} className="hover:bg-gray-200">
              <td className="p-2 border">{i.title}</td>
              <td className="p-2 border">
                <img
                  src={`http://localhost:5000/uploads/${i.image}`}
                  className="rounded"
                  style={{ height: "60px", width: "80px", objectFit: "cover" }}
                  alt="Event"
                />
              </td>
              <td className="p-2 border">{i.date}</td>
              <td className="p-2 border">{i.location}</td>
              <td className="p-2 border">{i.description}</td>
              <td className="p-2 border">{i.time}</td>
              <td className="p-2 border">{i.expectedAttendees}</td>
              <td className="p-2 border text-center">
                <button
                  className="bg-blue-400 text-white px-3 py-1 rounded mx-3"
                  onClick={() => addto(i)}
                >
                  Add to event
                </button>
                <button className="bg-yellow-400 text-white px-3 py-1 rounded mx-3">
                  Edit
                </button>
                <button
                  className="bg-red-400 text-white px-4 py-1 rounded"
                  onClick={() => handleDelete(i._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for selected student */}
      {show && selectedid && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-semibold mb-4 text-center text-purple-600">
              Event Details
            </h2>

            <form className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedid.titleChecked}
                  onChange={(e) =>
                    setSelectedid({ ...selectedid, titleChecked: e.target.checked })
                  }
                />
                <span>Title: {selectedid.title}</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedid.dateChecked}
                  onChange={(e) =>
                    setSelectedid({ ...selectedid, dateChecked: e.target.checked })
                  }
                />
                <span>Date: {selectedid.date}</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedid.locationChecked}
                  onChange={(e) =>
                    setSelectedid({ ...selectedid, locationChecked: e.target.checked })
                  }
                />
                <span>Location: {selectedid.location}</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedid.descriptionChecked ?? true}
                  onChange={(e) =>
                    setSelectedid({ ...selectedid, descriptionChecked: e.target.checked })
                  }
                />
                <span>Description: {selectedid.description}</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedid.timeChecked ?? true}
                  onChange={(e) =>
                    setSelectedid({ ...selectedid, timeChecked: e.target.checked })
                  }
                />
                <span>Time: {selectedid.time}</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedid.expectedAttendeesChecked ?? true}
                  onChange={(e) =>
                    setSelectedid({ ...selectedid, expectedAttendeesChecked: e.target.checked })
                  }
                />
                <span>Expected Attendees: {selectedid.expectedAttendees}</span>
              </label>

              {/* ✅ IMAGE CHECKBOX */}
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedid.imageChecked}
                  onChange={(e) =>
                    setSelectedid({ ...selectedid, imageChecked: e.target.checked })
                  }
                />
                <span>Image: {selectedid.image}</span>
              </label>
            </form>

            <div className="text-center mt-6 flex justify-center gap-3">
              <button
                onClick={() => setShow(false)}
                className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded"
              >
                Close
              </button>

              <button
                onClick={async () => {
                  const dataToSave = {
                    title: selectedid.titleChecked ? selectedid.title : "",
                    date: selectedid.dateChecked ? selectedid.date : "",
                    location: selectedid.locationChecked ? selectedid.location : "",
                    description: selectedid.descriptionChecked ? selectedid.description : "",
                    time: selectedid.timeChecked ? selectedid.time : "",
                    expectedAttendees: selectedid.expectedAttendeesChecked ? selectedid.expectedAttendees : "",
                    image: selectedid.imageChecked ? selectedid.image : "", // ✅ include image
                  };

                  await axios.post("http://localhost:5000/api/selectedEvents", dataToSave);
                  alert("Event saved to MongoDB Atlas!");
                  setShow(false);
                  getSavedEvents(); // refresh Box3 data
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
function Studentdata5() 
{
  const[show,setShow]=useState(false);
  const[select,setSelect]=useState(null);
  const add=(i)=>
  {
    alert(i._id);
    setShow(true);
    setSelect(i);

  }
 
  const handleDelete=async(id)=>
  {
    if(confirm("are you sure to delete"))
    {
        await axios.delete(`${"http://localhost:5000/api/students"}/${id}`);
    }
    getstudents();
  }
  const[students,setStudents]=useState([]);
  
  const getstudents=async()=>
  {
    const r=await axios.get("http://localhost:5000/api/students");
    setStudents(r.data);
  };
 useEffect(()=>
{
  getstudents();
},[]);
    
  
  

  return (
    <div>
     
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

            <th className="p-2 border">
                 Time
            </th>

            <th className="p-2 border">
                 Expected Attendees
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
              <td className="p-2 border">
                {i.time}
              </td>
              <td className="p-2 border">
                {i.expectedAttendees}
              </td>
              <td className="p-2 border text-center -x-2">

                <button className="bg-blue-400 hover:bg-yellow-500 text-white px-3 py-1 rounded mx-3"
                onClick={()=>add(i)}>Add to Event</button>

                    <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded mx-3"> 
                      Edit
                    </button>

                    <button className="bg-red-400 hover:bg-red-500 text-white px-4 py-1 rounded"
                     onClick={()=>handleDelete(i._id)}> 
                      Delete
                    </button>
                </td>
            </tr>
          ))}
        </tbody>
      </table>
      {show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow-lg w-96">
              <h2 className="text-xl font-semibold mb-4">Event Form</h2>
              <p className="mb-4 text-gray-600">
                This is where your form content will go.
              </p>
              <p>{select.title}</p>
              <p>{select.date}</p>
              <p>{select.location}</p>
              <p>{select.description}</p>
              <p>{select.time}</p>
              <p>{select.expectedAttendees}</p>
              <button onClick={()=>setShow(false)} className="bg-gray-200 border border-gray-200 p-3">
                close</button>
              </div>
              </div>
      )}
      

        </div>
  )
}
        
      

export default Practice5;