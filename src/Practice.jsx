import { useState } from 'react'
import './App.css'

function Practice()
{
    return(
        <div>
           <NewWindow/>  
        </div>
    )
}
function EventSection()
{
    return(
        <div>
            <h1 className="text-center font-bold text-purple-500 text-xl ">Upcoming Event</h1>
        </div>
    )
}

function AddEvent()
{
    const[message,setMessage]=useState();
    const[formdata,setFormdata]=useState(
        {
            title:"",
            date:"",
            location:"",
            description:"",
        }
    )
    return(
        <div>
            <h1>Add New Event</h1>
            <form>
                <input type="text" name="Title" value="title"/>
                <input type="date" name="Date" value="date"/>
                <input type="text" name="Location" value="location"/>
                <input type="text" name="Description" value="description"/>
                <button type="submit">Submit Button</button>
            </form>
        </div>
    )
}

function NewWindow()
{
    const[data,setData]=useState(
        {
            title:"",
            date:"",
            location:"",
            description:"",
        }
    )
    return(
        <div className="w-[40%] h-[500%] border border-gray-700 rounded-xl mt-[5%] ml-[30%] mb-10">

            <div>
                <img src="public\image\leaves.jpeg" className="rounded-xl" style={{width:"600px",height:"140px"}}/>
            </div>

            <h1 className="text-center font-bold text-2xl text-black pt-6">Registration Form</h1>
            <p className="text-center text-black">please fill all details carefully</p>
            <form>
                <div>
                <p className="font-bold pl-10 pt-6">Title*</p>
                <input type="text" name="Title" className="border border-gray-300 rounded-xl ml-10 w-[90%] p-2 mt-2"/>
                </div>

                <div>
                <p className="font-bold pl-10 pt-6">Date*</p>
                <input type="date" name="Date" className="border border-gray-300 rounded-xl ml-10 w-[90%] p-2 mt-2"/>
                </div>

                <div>
                <p className="font-bold pl-10 pt-6">Location*</p>
                <input type="text" name="Location" className="border border-gray-300 rounded-xl ml-10 w-[90%] p-2 mt-2"/>
                </div>

                <div>
                <p className="font-bold pl-10 pt-6">Description*</p>
                <input type="text" name="description" className="border border-gray-300 rounded-xl ml-10 w-[90%] p-2 mt-2"/>
                </div>

                <button type="submit" className="border border-gray-300 rounded-xl ml-[35%] w-[30%] p-2 mt-6 mb-6 bg-gray-200 font-bold" >Submit Button</button>

            </form>
        </div>
    )
}

export default Practice