import { useState } from 'react'
import './App.css'
import axios from 'axios';
import { useNavigate } from "react-router-dom"; 

function Practice4()
{
  return(
    <div>
      <EventSection/>
      <br></br>
      <Studentdata/>
      <br></br>
       <br></br>
        <br></br>
         <br></br>
      
    </div>
  )
}

function EventSection()
{
  return(
    <div>
      <h1 className="font-bold text-5xl text-purple-500 text-center pt-5"> Add New Event</h1>
    </div>
  )
}



function Studentdata() {
  const navigate = useNavigate();

  const closing = () => {
    alert("go back");
    navigate("/event");
  };

  const[forms, setForms] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
    time: "",
    expectedAttendees: "",
    image: null, // NEW
  });

  const handleChanges = (e) => {
    setForms({ ...forms, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setForms({ ...forms, image: e.target.files[0] });
  };

 const handleSubmits = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("title", forms.title);
  formData.append("date", forms.date);
  formData.append("location", forms.location);
  formData.append("description", forms.description);
  formData.append("time", forms.time);
  formData.append("expectedAttendees", forms.expectedAttendees);

  if (forms.image) {
    formData.append("image", forms.image); // file
  }

  try {
    const response = await axios.post(
      "http://localhost:5000/api/students",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    alert("User saved successfully!");
    setForms({
      title: "",
      date: "",
      location: "",
      description: "",
      time: "",
      expectedAttendees: "",
      image: null,
    });
  } catch (error) {
    console.error("Error submitting form:", error);
    alert("Failed to save user");
  }

  getstudents();
};


  return (
    <div className="rounded-xl border border-gray-200 w-[50%] ml-[25%] p-5">
      <form onSubmit={handleSubmits}>
        {/* Title */}
        <p className="text-black font-bold text-2xl text-center pt-5">Title</p>
        <input
          type="text"
          name="title"
          value={forms.title}
          className="border border-gray-400 rounded-xl py-3 px-10 ml-[32%]"
          onChange={handleChanges}
          required
        />

        {/* Date */}
        <p className="text-black font-bold text-2xl text-center pt-5">Date</p>
        <input
          type="text"
          name="date"
          value={forms.date}
          className="border border-gray-400 rounded-xl py-3 px-10 ml-[32%]"
          onChange={handleChanges}
          required
        />

        {/* Location */}
        <p className="text-black font-bold text-2xl text-center pt-5">Location</p>
        <input
          type="text"
          name="location"
          value={forms.location}
          className="border border-gray-400 rounded-xl py-3 px-10 ml-[32%]"
          onChange={handleChanges}
          required
        />

        {/* Description */}
        <p className="text-black font-bold text-2xl text-center pt-5">Description</p>
        <input
          type="text"
          name="description"
          value={forms.description}
          className="border border-gray-400 rounded-xl py-3 px-10 ml-[32%]"
          onChange={handleChanges}
          required
        />

        {/* Time */}
        <p className="text-black font-bold text-2xl text-center pt-5">Time</p>
        <input
          type="text"
          name="time"
          value={forms.time}
          className="border border-gray-400 rounded-xl py-3 px-10 ml-[32%]"
          onChange={handleChanges}
          required
        />

        {/* Expected Attendees */}
        <p className="text-black font-bold text-2xl text-center pt-5">Expected Attendees</p>
        <input
          type="text"
          name="expectedAttendees"
          value={forms.expectedAttendees}
          className="border border-gray-400 rounded-xl py-3 px-10 ml-[32%]"
          onChange={handleChanges}
          required
        />

        {/* Image Upload */}
        <p className="text-black font-bold text-2xl text-center pt-5">Upload Image</p>
        <input
          type="file"
          name="image"
          accept="image/*"
          className="border border-gray-400 rounded-xl py-3 px-10 ml-[32%]"
          onChange={handleImageChange}
          required
        />

        {/* Buttons */}
        <button
          type="submit"
          className="bg-blue-500 py-4 mt-10 ml-[28%] px-[18%] text-white font-bold text-xl rounded-xl"
        >
          Save
        </button>

        <button
          type="button"
          onClick={closing}
          className="bg-gray-500 py-4 mt-5 mb-5 ml-[45%] px-5 text-white font-bold text-xl rounded-xl"
        >
          Back
        </button>
      </form>
    </div>
  );
}




export default Practice4;