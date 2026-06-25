import { useState, useCallback } from 'react'
import { useEffect } from 'react'
import {useRef} from "react"
import emailjs from "emailjs-com"
import axios from 'axios';
import { useNavigate } from "react-router-dom"; 
import './App.css'

const Nav = () =>
{
      return(
      <div>
      <h1 className="text-5xl">Welcome</h1>
      </div>
      )
  
}

function Gurpargas() 
{
 const Students = ["Sneha","Talwinder","Raman"];
  const [count, setCount] = useState(0)
  {
    Students.map (( v,i) => (<div>{v},{i}</div>))}
   
  
  const [savedEvents, setSavedEvents] = useState([]);

const getSavedEvents = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/selectedEvents");
    setSavedEvents(res.data);
  } catch (err) {
    console.error("Error fetching saved events:", err);
  }
};

useEffect(() => {
  getSavedEvents();
}, []);

return (
<div>
  

 <Create/>
 <Auto/>
 <br></br>
 <br></br>
 <br></br>
 <Missionsnew/>
 <br></br>
 <br></br>
 
 <Servicetabs/>
 <br></br>
 <br></br>
 <PhotosNew/>
 <br></br>
 <br></br>
 
 <Data/>
 <br></br>
 <br></br>
 <Tabs/>
 <br></br>
 <br></br>
 <Box2/>
 <br></br>
 <br></br>
 

 <br></br>
 <br></br>
 <Boxes/>
 <br></br>
<Box3 events={savedEvents} />

 
 <Practice/>
 
 
</div>
  )
}

function Appp()
{
  const[count,setCount]=useState(0);
  const S=useCallback(()=>
  {
    alert(count)
  },
[count])
return(
  <div>
    <h1 className="text-center">{count}</h1>
    <button onClick={()=>setCount(count+1)} className="bg-pink-200 border border-gray-100 p-3">Increment</button>
    <button onClick={S} className="bg-blue-200 border border-gray-100 p-3">showalert</button>
  </div>
)
}
function Arr(){
  const Simple = [
    {
      Name:"Ram",
      roll:10,
    },
    {
      Name:"Sharma",
      roll:20,
    },
  ]
  return(
    <div>
      <p> {Simple.map((value)=> <p> {value.Name}{value.roll}</p>)} </p>
      
    </div>
  )
 
}
function New(){
  const User={
    city:"Dasuya",
    contact:123
  }
  return (
    <div>
      {User.city}
      {User.contact}
    </div>
  )
}

function Dew(){
  const [name,SetName]= useState("Ram")
  return(
    <div>
      {name}
    </div>
  )
}

function Array(){
  var colors=["Red","Green"];
  return(
    <div>
      {colors}
    </div>
  )
}
function Info(){
  const names="Sneha Handa"
  let age=20
  var city="Dasuya"

return(
  <div>
    Name is {names}
    Age is {age}
    Address is {city}
    

  </div>
)
}

function Create()
{
  const [dactive,setDactive] =useState('one');
  const [isMenuOpen,setIsMenuOpen] =useState(false);
  const [isopen,setIsopen]=useState(false);
  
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
 const navigate = useNavigate();

 const handleOkClick = () => {

    setIsopen(false);

    navigate("/event");
  };


  const handleclick=(v)=>
  {
    if(v.id==='eight')
    {
      setIsopen(true)
    }
    else
    {
      const element=document.getElementById(v.id);
      if(element)
      {
        element.scrollIntoView({behavior:"smooth"});
      }

    }
  }

  const [form, setForm] = useState({
      email: "",
      password: "",
    });
  
    

  
    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };
  
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const r = await axios.post("http://localhost:5000/api/login", form);

    if (r.data.success) {
      alert("Login Successful!");
      handleOkClick();   
    }
  } catch (err) {
    alert(err.response.data.message);
  }
};


  return (
    <div className="relative bg-white shadow-md">
      <div className="flex items-center justify-between px-4 md:px-16 py-4 w-full">
        <div className="flex items-center">
          <img src="/image/Logo.jpg" className="h-16 w-16" alt="Logo" />
          <h1 className="text-2xl pl-3 text-blue-700 ">
            GyanPargasTrust (Regd.)
          </h1>
        </div>

        <div className="hidden  md:block">
          {AOB.map((v, i) => (
            <a
              key={i}
             
              onClick={(e)=>{
                e.preventDefault();
                handleclick(v)}}
              className={`px-4 py-2 rounded transition duration-200
                ${
                  v.id === dactive
                    ? 'bg-blue-900 text-white'
                    : v.id === 'eight'
                    ? 'bg-green-900 text-white'
                    : 'text-gray-700 hover:bg-green-100 hover:text-gray-900'
                }`}
            >
              {v.name3}
            </a>
          ))}
        </div>
        
            {isopen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow-lg w-96">
              <h2 className="text-5xl font-bold mb-10 ml-10 text-blue-700 ">Login Please</h2>
              
        <form onSubmit={handleSubmit}>
        <p className="text-gray-600 text-xl font-bold pb-1 pl-[35%]">Email</p>
        <input
          type="text"
          name="email"
          value={form.email}
          className="border border-gray-400 rounded-xl pl-10 ml-[15%] py-3"
          onChange={handleChange}
          required
        />
        <p className="text-gray-600 text-xl font-bold pb-1 pt-5 pl-[35%]">Password</p>
        <input
          type="password"
          name="password"
          value={form.password}
          className="border border-gray-400 rounded-xl pl-10 ml-[15%] py-3"
          onChange={handleChange}
          required
        />
        <br/>
        <br></br>
        <div className="flex">
        <button type="submit" 
        className=" bg-gray-500 text-white px-4 py-2 rounded ml-[20%]">OK</button>
        <button
                onClick={() => setIsopen(false)}
                className=" bg-blue-600 text-white px-2 py-2 rounded ml-[25%]"
              >
                Close
              </button>
              </div>
      </form>
 


              
            </div>
          </div>
        )}

        <div className="block md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-700 hover:text-green-600 text-3xl"
          >
            {isMenuOpen ? '✖' : '☰'}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="block md:hidden bg-white absolute top-full left-0 w-full">
          <div className="px-4 py-4 ">
            {AOB.map((v, i) => (
              <a
               href={`#${v.id}`}
                className="block text-green-900 hover:text-green-600 px-2 py-2  border-gray-100"
              >
                {v.name3}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

function Sect()
{
  return(
    <div>
      <section id="home" className="relative h-screen w-full h-[70vh] text-white"></section>
    </div>
  )
}

function Auto()
{
  return(
    <div  id="one" className="relative h-[100vh] overflow-hidden ">
      <video autoPlay muted loop className="absolute top-0 left-0 w-full h-full object-cover ">
        <source src="public\image\FreeEyes.mp4" type="video/mp4"/>
      </video>
      <div className="relative z-10 text-center flex flex-col items-center justify-center h-full">
         <p className="text-gray-300  text-xl ">Certified in compliance with ISO 9001:2015 (Quality Management System).</p>
     
  <h1 className="text-3xl md:text-6xl mb-6   font-extrabold text-white ">Building a 
      <span className=" text-green-900 "> Sustainable
     Future</span></h1>
      
         <p className="md:text-2xl mb-10 text-white">
        join us in protecting our planet through
        {" "}

      <span className="font-semibold text-green-300"> conservation</span>
      {" "}
        <p className="font-semibold text-green-300"> education,
        {" "}
        <span className="font-semibold text-white"> and</span>
        {" "}
        <span className="font-semibold text-green-300"> community action.</span></p>
      
      
      
       
        </p>
    



   
      
        </div>
        </div>

  )
}
function Mission()
{
  return(
    <div id="About">
    <h4 className=" text-center text-blue-600"> SINCE JANUARY 2019 </h4>
    <br></br>
    <h2 className="text-5xl text-center text-blue-800 font-bold"> ABOUT OUR MISSION</h2>
    <br></br>

       <div style={{paddingLeft:"260px"}} className="flex">
        <p className="text-blue-700  font-semibold text-xl ">Gyan Pargas Trust(Regd.)   </p>
        <p className="font-semibold text-xl pl-2">   is committed to serving society in the fields of  </p>
        <p className="font-semibold text-xl text-blue-500 pl-2"> Education, Health and </p>
    </div>

     <div style={{paddingLeft:"260px"}} className="flex ">
      <p className="font-semibold text-xl text-purple-500"> Employment.</p>
      <p className="font-semibold text-xl pl-3"> With a sincere  spirit of service, we aim to uplift human values and empower </p>
     </div>

     <div style={{paddingLeft:"260px"}} className="flex">
      <p className="font-semibold text-xl"> communities. We are concerned not only with these areas but also with providing</p>
      <p className="text-blue-700 font-semibold text-xl pl-2"> free Education,</p>
     </div>

     <div className="flex" style={{paddingLeft:"260px"}} >
      <p className="font-semibold text-xl text-blue-700"> Health, Trainings up to Industrial Employment, and nurturing Gurmat understanding </p>
      <p className="font-semibold text-xl pl-2"> for the </p>
     </div>

     <div className="flex" style={{paddingLeft:"260px"}} >
     <p className="font-semibold text-xl"> holistic development of society.</p>
     </div>
     
    </div>
  );
}




function Photos()
{
  const[but,setBut]=useState(false);
  const[user,setUser]=useState();
  const[pass,setPass]=useState();
  const[okb,setOkb]=useState(false);
  function funn()
  {
    alert("welcome");
    setOkb(true);
  }
  return(
    <div className="md:relative bg-blue-200 md:min-h-screen md:max-w-6xl  md:mx-auto p-20 rounded-2xl  mx-[3%]">
      
      <div className="flex justify-between md:items-center md:mb-6 md:py-2 mb-15 gap-3">
      <h1 className="">OUR EXECUTIVE LEADERSHIP</h1>
      <button className="bg-blue-600 md:rounded-lg text-white md:px-4 md:py-4 font-bold hover:bg-blue-700 transition-colors"
       onClick={()=>setBut(true)}>ADD MEMBER</button>
      
      </div>
      {but && (
        <div className="rounded-xl p-20 bg-white">
          <div>
          <p className="font-bold text-blue-300 font-2xl">username</p>
          <input type="text" value={user} onChange={(e)=>setUser(e.target.value)} className="rounded-xl p-2 border border-gray-200"/>
          <p className="font-bold text-blue-300 font-2xl">password</p>
          <input type="text" value={pass} onChange={(e)=>setPass(e.target.value)} className="rounded-xl p-2 border border-gray-200"/>
          <br></br>
          <br></br>
          <button onClick={funn} className="font-bold p-2 bg-gradient-to-r from-pink-200 to-blue-200">ok</button>
          <br></br>
          <br></br>
          <button onClick={()=>setBut(false)} className="font-bold p-2 bg-gradient-to-r from-blue-200 to-pink-200">close</button>
          </div>
          {okb && (
            <div>
              <h1 className="text-center font-bold  font-2xl text-pink-400">welcome {user}</h1>
              </div>
          )}
          </div>
      )}
      
        <div className="bg-white p-3 shadow-lg border border-gray-200 mt-6 mx-auto max-w-6xl " style={{height:"510px"}} >
        <div className="flex">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 mt-6 w-60 mr-1" style={{height:"210px"}} >
      <img src="public\image\IMG-20250906-WA0013.jpg" className=" rounded-full h-20 w-20 ml-20"/>
      <br></br>
      <p className="font-bold text-center"> Giani Kewal Singh</p>
      <p className="text-center"> Pattern</p>

</div>
  <div className="bg-white  rounded-xl  shadow-lg border border-gray-200 mt-6 w-60  mr-1" style={{height:"210px"}} >
      <img src="public\image\IMG-20250906-WA0016.jpg" className=" rounded-full h-20 w-20 ml-20"/>
      <br></br>
      <p className="font-bold text-center"> S. Salochan bir Singh</p>
      <p className="text-center"> President</p>

</div>
  <div className="bg-white  rounded-xl  shadow-lg border border-gray-200 mt-6 w-60  mr-1" style={{height:"210px"}} >
      <img src="public\image\IMG-20250906-WA0014.jpg" className=" rounded-full h-20 w-20 ml-20"/>
      <br></br>
      <p className="font-bold text-center"> S. Khushhal Singh</p>
      <p className="text-center"> Sr.Vice President</p>

</div>
  <div className="bg-white  rounded-xl  shadow-lg border border-gray-200 mt-6 w-60  mr-1" style={{height:"210px"}} >
      <img src="public\image\advocate.jpg" className=" rounded-full h-20 w-20 ml-20"/>
      <br></br>
      <p className="font-bold text-center"> S. Jaswinder </p>
      <p className="font-bold text-center">Singh(ADVOCATE)</p>
      <p className="text-center"> Legal Advisor</p>
      <p className="font-bold text-center">📱98148-98802</p>

</div>
</div>
 <div className="flex mr-10">
        <div className="bg-white  rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 mr-1 " style={{height:"210px"}} >
      <img src="public\image\IMG-20250906-WA0012.jpg" className=" rounded-full h-20 w-20 ml-20"/>
      <br></br>
      <p className="font-bold text-center"> S. Major Singh</p>
      <p className="text-center"> Finance Secretary</p>
      <p className="text-center">📱98152-37030</p>
</div>
  <div className="bg-white  rounded-xl  shadow-lg border border-gray-200 mt-6 w-60  mr-1"style={{height:"210px"}} >
      <img src="public\image\5 S.Gurkirpal Singh-Secretary.jpg" className=" rounded-full h-20 w-20 ml-20"/>
      <br></br>
      <p className="font-bold text-center"> S. Gurkirpal Singh</p>
      <p className="text-center"> Secretary</p>

</div>
  <div className="bg-white  rounded-xl  shadow-lg border border-gray-200 mt-6 w-60  mr-1 " style={{height:"210px"}} >
      <img src="public\image\6 S.Pritam Singh- Joint Secretary.jpg" className=" rounded-full h-20 w-20 ml-20"/>
      <br></br>
      <p className="font-bold text-center"> S. Pritam Singh</p>
      <p className="text-center"> Joint Secretary</p>
      <p className="font-bold text-center"> 📱95920-33309</p>

</div>
</div>

      
      </div>
      </div>
  )
}
function Donate()
{
  return(
    <div className="bg-gradient-to-r from-green-500 to-blue-500 shadow-lg " style={{height:"850px"}}>
      <br></br>
      <br></br>
    <h1 className="text-white font-semibold text-center  text-4xl"> Make a Donation </h1>
    <p className="text-white text-center text-xl">Your donation directly funds education kits, medical supplies, and training</p>
    <p className="text-white text-center text-xl"> for community-led initiatives. Every contribution makes a difference.</p>
    <div className="bg-gradient-to-r from-green-500 to-blue-500  p-3 shadow-lg border border-gray-200 mt-[5%] mx-2 mx-auto max-w-4xl rounded-xl " style={{height:"650px"}} >
      
      <p className="text-white font-semibold text-center text-3xl"> </p>
    
      
      <div className="mt-10" style={{marginLeft:"310px"}}>
      <img src="public\image\scanner.jpg" className="  rounded-2xl " style={{ width: "270px"}}/>
      
      </div>
      <div style={{marginLeft:"40px"}}>
      <p className="text-gray font-semibold text-center text-xl">UPI: 9815237030m@pnb</p>
      </div>
      
      <p className="text-yellow-400 pt-5 font-semibold text-center text-3xl">Merchant: Gyan Pargas Trust(Regd.) Ludhiana</p>
      <br></br>
      <p className="text-white text-1xl font-bold pt-3 pl-5">Bank Transfer:</p>
      <p className="text-yellow-500 font-bold text-1xl pt-3 pl-5">A/c 4507000100065516, IFSC PUNB0450700</p>
      <p className="text-yellow-500 font-bold text-1xl pt-3 pl-5">Branch-Rajguru Nagar,Ludhiana,Punjab(INDIA)</p>
      <p className="text-white font-bold text-1xl pt-3 pl-5">Pin Code: 141012</p>
    </div>
    <br></br>
    <br></br>
    <br></br>
    <br></br>
    </div>
  )
}
function Data()
{
  return(
    <div id="six" className="bg-gradient-to-r from-green-600 to-blue-500 shadow-lg " style={{height:"940px"}}>
      <br></br>
      <div className="max-w-7xl mx-auto px-4 ">
        <div className="text-center  text-white mb-3">
          <h2 className="text-3xl md:text-4xl font-bold"> Make a Donation </h2>
          <p className="text-1xl max-w-2xl mx-auto"> Your donation directly funds education kits, medical supplies, and training</p>
          <p className="text-1xl max-w-2xl mx-auto">for community-led initiatives. Every contribution makes a difference.</p>

        </div>
        <div className="max-w-3xl mx-auto mb-[30%] "  style={{width:"80%" ,marginLeft:"17%",height:"45%"}}>
          <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-2">
            <div className="mt-0 text-center">
              <h1 className="text-2xl md:text-3xl font-bold mb-6 text-white">Ways To Donate</h1>
              <div className="flex justify-center mb-6">
              <img src="public\image\scanner.jpg"></img>
              </div>
              <p className="text-white font-semibold text-center text-xl">UPI: 9815237030m@pnb</p>
              <p className="text-yellow-500 pt-5 font-bold sm:text-2xl md:text-4xl">Merchant: Gyan Pargas Trust(Regd.) Ludhiana</p>
  
      <div className="flex mt-2">
      <p className="font-bold text-white pl-5 text-xl pt-2">Bank Transfer:</p>
      <p className="font-bold text-yellow-500 pl-5 text-xl pt-2">Punjab National Bank</p>
      </div>
      <div className="flex mt-2">
      <p className="font-bold text-white pl-5 text-xl">A/c:-</p>
      <p className="font-bold text-yellow-500 pl-5 text-xl">4507000100065516</p>
      </div>
      <div className="flex mt-2">
      <p className="font-bold text-white pl-5 text-xl">IFSC:-</p>
      <p className="font-bold text-yellow-500 pl-5 text-xl">PUNB0450700</p> 
      </div>
      <div className="flex mt-2">
      <p className="font-bold text-white pl-5 text-xl">Branch:-</p>
      <p className="font-bold text-yellow-500 pl-5 text-xl">Rajguru Nagar, Ludhiana, Punjab (INDIA)</p>
      </div>
      <div className="flex mt-2">
      <p className="font-bold text-white pl-5 text-xl pb-2">Pin Code:-</p>
      <p className="font-bold text-yellow-500 pl-5 text-xl pb-2">141012</p>
      </div>
      </div>
      </div>
      
      </div>
      </div>  
      </div>
);
}

function Missionsnew()
{
  return(
    <div id="two">
      <h1 className="text-center text-blue-500 text-2xl">Since January 2019</h1>
      <h1 className="text-center font-bold text-6xl text-blue-800 pt-2">About Our Mission</h1>

      <div className=" text-xl pt-10 md:pl-[8%] pl-8 ">
      <span className="font-bold text-black  ">Gyan Pargas Trust (Regd.)</span>
       is committed to serving society in the fields of
      <span className="font-bold text-black "> Education, Health and Employment. </span>
       With a sincere
      </div>

      <p className="text-xl pt-2 md:pl-[8%] pl-8">spirit of service, we aim to uplift human values and empower communities. We are concerned not only with these areas but also with</p>
      
      <div className=" text-xl pt-2 md:pl-[8%] pl-8">
      <span>providing</span>
      <span className="text-black font-bold"> free Education, Health, Trainings up to Industrial Employment, and nurturing Gurmat understanding</span>
      <span> for the holistic</span>
      </div>
      

      <h1 className="text-xl pt-2 md:pl-[8%] pl-8">development of society.</h1>


      
    </div>
  )
}


function Servicetabs() {
  const [activetab, setActivetab] = useState(0);

  const Services = [
    {
      title: "Education",
      description: "Providing free and quality education to underprivileged children and adults.",
      features: ["School programs", " Adult Literacy", " Scholarships"],
      color: "from-blue-500 to-indigo-500",
      textcolor: "text-blue-900",
      image: "/image/education.jpg",
    },
    {
      title: "Health",
      description: "Ensuring access to health services and medical awareness for communities.",
      features: [" Medical Camps", " Health awareness", "Free medicines"],
      color: "from-green-500 to-teal-500",
      textcolor: "text-green-900",
      image: "/image/heart.jpg",
    },
    {
      title: "Employment",
      description: "Offering training and industrial employment opportunities to youth.",
      features: [" Skill development", " Job placement", " Industrial training"],
      color: "from-purple-500 to-pink-500",
      textcolor: "text-purple-900",
      image: "/image/emp.jpg",
    },
  ];

  return (
    
    <div  className="grid grid-cols-1 sm:grid-cols-2 gap-10 p-6 relative">
      <div className="w-full">
        <img src={Services[activetab].image}
          className="rounded-2xl w-full h-auto object-cover transition-transform duration-500"
          alt={Services[activetab].title}
        />
      </div>

      <div className="flex flex-col justify-center">
        <h1 className="text-blue-800 text-2xl font-bold text-center mb-4">Our Impact</h1>

        <p className="font-bold px-3">
          Over the past decade, we've worked tirelessly to provide
          <span className="text-blue-800 font-bold"> Education, Health and Employment </span>
          services. Our holistic approach combines innovative solutions with community empowerment.
        </p>

        <div className="flex flex-wrap gap-2 mt-6">
          {Services.map((i, index) => (
            <button
              key={i.title}
              onClick={() => setActivetab(index)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                activetab === index? `bg-gradient-to-r ${i.color} text-white shadow-lg scale-105`: "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {i.title}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 mt-6">
          <div className="flex items-center mb-4">
            <div className={`w-3 h-3 rounded-full mr-3 bg-gradient-to-r ${Services[activetab].color}`}></div>
            <h2 className="text-xl font-bold text-gray-800">{Services[activetab].title}</h2>
          </div>
          <p className={`${Services[activetab].textcolor} mb-4 font-medium`}>
            {Services[activetab].description}
          </p>
        <div className="grid grid-cols-6 sm:grid-cols-2">
  {Services[activetab].features.map((m) => (
    <div >{m}</div>
  ))}
</div>


        </div>
      </div>
      
    </div>
  );
}


function Black()
{
  return(
    <div classname="bg-blue-900 " style={{height:"890px"}}>
      <h1>hello</h1>
    </div>
  )
}
function Star()
{
return(
 <div className=" flex flex-col md:flex-row bg-gray-600 gap-10 px-2 py-5 ">
  <div className="bg-gray-900 rounded-2xl md:w-[30%] md:h-800  mx-2 md:ml-8" >
    <p className="text-white text-center text-2xl font-bold pt-3 pb-1 pl-10" >GYAN PARGAS</p>
    <p className="text-white text-center text-2xl font-bold pl-10"> TRUST(Regd.)</p>
    <p className="text-white font-bold pt-4 pl-10">Sri Gurdwara Sahib Akal Bunga</p>
    <p className="text-white font-bold pl-10">Sahib (Mata Shamsher Kaur)</p>
    <p className="text-white pl-10">Budhewal Budhewal Opposite Sugar</p>
    <p className="text-white pl-10"> Mill, Distt. Ludhiana,Pin Code 141112 ,</p>
    <p className="text-white pl-10 pb-2"> India</p>
    <div className="flex">
    <p className="text-white pl-10">Certified in compliance with </p>
    <p className="text-white pl-2 font-bold">ISO</p>
    </div>
    <p className="text-white pl-10">9001:2015 (Quality Management</p>
    <p className="text-white pl-10 pb-2">System)</p>
    <p  className="text-white pl-10">Dedicated to serving society in</p>
    <div className="flex">
      <p  className="text-white pl-10">Education,Health&Employment</p>
      <p  className="text-green-300 pl-2"> with</p>
    </div>
    <p className="text-white pl-10 pb-2">a sincere spirit of service.</p>
    </div>

    <div className=" grid grid-rows-1 md:grid-cols-3 md:w-[60%] ">
      <div className="text-white ml-3 font-bold">
      <ul className="py-2 "> Quick links</ul>
      <hr width="80%"></hr>
      <li className="pt-2 ml-3 md:pt-6"> About</li>
      <li className="pt-2 ml-3 md:pt-6">Programs</li>
      <li className="pt-2 ml-3 md:pt-6">Volunteer</li>
      <li className="pt-2 ml-3 md:pt-6"> Donate</li>
    </div>
    
    <div className="text-white ml-3 font-bold">
      <ul className="py-2"> Programs</ul>
      
      <hr width="80%"></hr>
      <li className="pt-2 ml-3 md:pt-6"> Health</li>
      <li className="pt-2 ml-3 md:pt-6"> Education</li>
      <li className="pt-2 ml-3  md:pt-6">Employment</li>
    </div>
    
      <div className="text-white ml-3 font-bold ">
      <ul className="py-2"> Follow us</ul>
      <hr width="80%"></hr>
    </div>
    </div>          
</div>

);
}

function Practice()
{
  return(
    <div>
    <div className="bg-gray-700 flex flex-col md:flex-row ">

      <div className="bg-gray-800  md:w-[25%] md:h-[70%] rounded-2xl md:my-10 md:mx-10 my-5 mx-8">
       <h1 className="text-white font-bold text-center pt-3 pb-1 ">GYAN PARGAS</h1>
       <h1 className="text-center text-white font-bold pb-3">TRUST(Regd.)</h1>
       <p className="text-white pl-7 font-bold ">Sri Gurdwara Sahib Akal Bunga</p>
       <p className="text-white pl-7 font-bold">Sahib (Mata Shamsher Kaur)</p>
       <p className="text-white pl-7">Budhewal Budhewal Opposite Sugar</p>
       <p className="text-white pl-7">Mill, Distt. Ludhiana,Pin Code 141112 ,</p>
       <p className="text-white pl-7 pb-3">India</p>
        <div className="flex">
       <p className="text-white pl-7">Certified in compliance with</p>
       <p className="text-white font-bold pl-1">ISO</p>
       </div>
       <p className="text-white pl-7 font-bold">9001:2015 (Quality Management</p>
       <p className="text-white pl-7 font-bold pb-3">System).</p>

       <p className="text-white pl-7">Dedicated to serving society in</p>
       <div className="flex">
       <p className=" pl-7 text-green-500">Education, Health & Employment</p>
       <p className="text-white pl-1">with</p>
       </div>
       <p className="text-white pl-7 pb-4">a sincere spirit of service.</p>
       
       
      </div>

      <div className="grid grid-rows-1 md:grid-cols-3 md:my-8 md:w-[60%] mx-10 ">
        <div>
          <h1 className="text-white font-bold md:py-3">Quick Links</h1>
          <hr width="80%"></hr>
          <ul>
            <li className="text-white md:py-2">About</li>
            <li className="text-white md:py-2">Programs</li>
            <li className="text-white md:py-2">Volunteer</li>
            <li className="text-white md:py-2 pb-3">Donate</li>
          </ul>
        </div>
        <div >
          <h1 className="text-white font-bold md:py-3 ">Programs</h1>
          <hr width="80%"></hr>
          <ul>
            <li className="text-white md:py-2">Health</li>
            <li className="text-white md:py-2">Education</li>
            <li className="text-white md:py-2 pb-3">Employment</li>
          </ul>
        </div>
        <div className="mb-4">
          <h1 className="text-white font-bold md:py-3">Follow Us</h1>
          <hr width="80%"></hr>
        </div>
      </div>
      </div>
      <div className="bg-gray-700"> 
      <p className="text-white pl-[3%]">_______________________________________________________________________________________________________________________________________________________________________________________________________</p>
      <div className="flex ml-[40%] mt-5">
        <p className="text-gray-200 ">© 2025</p>
        <p className="text-green-500 font-bold">GyanPargasTrust(Regd.).</p>
      </div>
      <p className="text-gray-200 pl-[44%] pb-[5%]" >All rights reserved.</p>
      </div>
    </div>
   
  )
}
function Moon()
{
  return (
    <div className="bg-gray-300">
    <br></br>
    <div className="bg-white  rounded-2xl md:w-[40%] md:h-[40%]" style={{marginLeft:"10%"}}>
    <h1 className="text-orange-600 text-2xl text-center font-bold">ਸਾਡੀਆਂ ਗਤੀਵਿਧੀਆਂ</h1>
    <h1 className="text-black text-2xl text-center">Our Activities</h1>
    </div>
    <p className="text-center text-2xl">Discover our vibrant community activities and memorable moments captured through</p>
    <p className="text-center text-2xl">photos and videos</p>
    <div className="flex gap-5 ml-20">
      <div className="bg-gray-200 h-60 rounded-2xl" style={{width:"30%"}}>
        
      </div>
      <div className="bg-gray-200 h-60 rounded-2xl" style={{width:"30%"}}>
        
      </div>
      <div className="bg-gray-200 h-60 rounded-2xl" style={{width:"30%"}}>
         
      </div>

    </div>

    </div>
  )
}
function Boxes()
{
  return(
    <div id="four" 
    className="bg-gray-200">
      <br></br>

      <div className="bg-white rounded-2xl mx-5 h-[5%] w-[90%]  md:w-[30%] md:h-[40%] md:mx-[35%]">
        <h1 className="text-orange-500 text-center font-bold text-4xl">ਸਾਡੀਆਂ ਗਤੀਵਿਧੀਆਂ</h1>
        <h1 className="text-black text-center text-4xl">Our Activities</h1>
      </div>

      <div>
      <h1 className=" md:pt-5 md:pl-[23%] px-[5%] pt-5 text-xl">Discover our vibrant community activities and memorable moments captured through </h1>
      <h1 className=" md:pb-5 md:pl-[44%] px-[5%] text-xl">photos and videos</h1>
      </div>
      <br></br>

      <div className="flex flex-col md:flex-row  ">

      <div className=" md:rounded-2xl md:w-[30%] md:h-[10%] w-[90%] h-[30%] ml-4 md:ml-[3%] mb-2">
          <img src="public\image\IMG-20250906-WA0014.jpg" className="w-full rounded-2xl"/>
        </div>

        <div className=" md:rounded-2xl md:w-[30%] md:h-[10%] w-[90%] h-[30%] md:ml-[2%] ml-4 mb-2">
          <img src="public\image\IMG-20250906-WA0015.jpg" className="w-full rounded-2xl"/>
        </div>

        <div className="md:rounded-2xl md:w-[30%] md:h-[10%]  w-[90%] h-[30%]  md:ml-[2%] ml-4 mb-2">
          <img src="public\image\IMG-20250906-WA0013.jpg" className="w-full rounded-2xl"/>
        </div>
      </div>

       

      <div className="flex flex-col md:flex-row ">

      <div className=" md:rounded-2xl md:w-[30%] md:h-[10%] w-[90%] h-[30%] mb-2 md:ml-[3%] ml-4">
          <img src="public\image\IMG-20250906-WA0011.jpg" className="w-full rounded-2xl"/>
      </div>

    
        <div className=" md:rounded-2xl md:w-[30%] md:h-[10%]  w-[90%] h-[30%]  mb-2 md:ml-[2%] ml-4">
          <img src="public\image\IMG-20250906-WA0011.jpg" className="w-full rounded-2xl"/>
        </div>

        <div className=" md:rounded-2xl md:w-[30%] md:h-[10%]  w-[90%] h-[30%] mb-2 md:ml-[2%] ml-4">
          <img src="public\image\IMG-20250906-WA0013.jpg" className="w-full rounded-2xl"/>
        </div>
        </div>

        <br></br>
      


      
        

        </div>
  )
}

function Box2()
{
  const form = useRef(null);

  const sendEmail = (e) => {
    e.preventDefault();
    if (!form.current) return;

    emailjs
      .sendForm(
        "service_2s8vlhk",    // Replace with your Service ID
        "template_r0uacc3",   // Replace with your Template ID
        form.current,
        "wOZxdMpY5CPOloAAH"   // Replace with your Public Key
      )
      .then(
        (result) => {
          console.log("Email sent:", result.text);
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.error("Email error:", error.text);
          alert("Failed to send message. Try again later.");
        }
      );
  };

  return(
    
    <div id="seven" className="bg-white">
      <h1 className="text-blue-500 font-bold md:text-7xl text-5xl text-center pt-5">Get In Touch</h1>
      <p className="md:text-2xl text-xl md:pl-[20%] md:pt-7 pl-5">We'd love to hear from you.Reach out to us for any inquiries,support,or to learn more</p>
       <p className="md:text-center md:pb-8 text-2xl ">about our mission to serve the community.</p>

      <div className="md:flex"> 

      <div className="md:flex-col">

        <div className="bg-white md:w-[110%] md:h-[17%] border border-black-300 rounded-2xl md:ml-[10%] ml-7 w-[85%] h-37 ">
          <h1 className="text-black font-bold text-2xl pl-20 pb-1 pt-4">Email</h1>
          <h1 className="text-black pl-20 pb-3">Send us your queries anytime</h1>
          <h1 className="text-black font-bold pl-20 pb-3">gyanpargastrust@gmail.com</h1>
          <h1 className="text-blue-500 pl-20 pb-5 font-bold">Send Email-</h1>
        </div>
        <br></br>

        <div className="bg-white md:w-[110%] md:h-[25%] border border-black-300 rounded-2xl md:ml-[10%] ml-7 w-[85%] h-37 ">
          <h1 className="text-black font-bold text-2xl pl-20 pb-1 pt-4">Phone</h1>
          <h1 className="text-black pl-20 pb-3">Call us during business hours</h1>
          <h1 className="text-black font-bold pl-20 pb-3">+91-98724 23236</h1>
          <h1 className="text-black font-bold pl-20 pb-3">+91-98152 37030 , 77102 99561;</h1>
          <h1 className="text-black pl-20 pb-5">☎️ 01612970295</h1>
          <h1 className="text-green-500 pl-20 pb-5 font-bold">Call Now-</h1>
        </div>
        <br></br>

        <div className="bg-white md:w-[110%] md:h-[27%] border border-black-300 rounded-2xl md:ml-[10%] ml-7 w-[85%] h-37 ">
          <h1 className="text-black font-bold text-2xl pl-20 pb-1 pt-4">Address</h1>
          <h1 className="text-black pl-20 pb-3">Visit our main office</h1>
          <h1 className="text-black font-bold pl-20 pb-2">Sri Gurdwara Sahib Akal Bunga Sahib</h1>
          <h1 className="text-black pl-20 font-bold pb-3">(Mata Shamsher Kaur) Budhewal</h1>
          <h1 className="text-black pl-20 font-bold pb-3">Opposit Sugar Mill, Distt.</h1>
          <h1 className="text-black pl-20 font-bold pb-3">Ludhiana,Pin Code 141112 , India</h1>
          <h1 className="text-purple-500 pl-20 pb-5 font-bold">Get Directions-</h1>
        </div>
        <br></br>
      </div>
      
      <div className="bg-white border border-gray-300 rounded-2xl md:w-[60%] md:h-[100%] md:ml-[10%] w-[85%] h-[80%] ml-7">
        <form ref={form} onSubmit={sendEmail}>
        <div className="flex mt-[4%]">
       <p className="text-green-500 font-bold text-3xl md:pl-8 pl-3">|</p>
       
       <h1 className="text-black font-bold md:text-3xl md:pl-8 pl-3 text-2xl pt-1">Send us a Message</h1>
       </div>
       <h1 className="text-black md:pl-8 md:pt-5 px-5 pt-5">Fill out the form below and we'll get back to you within 24 hours.</h1>

        <div className="hidden md:flex md:flex-row ">
      
        <h1 className="text-black md:pl-9 md:pt-5 pl-5 pt-5">Full Name*</h1>
        <h1 className="text-black md:pt-5 pt-10  md:pl-[35%] pl-5 ">Email Address*</h1>
        
        </div>
        <div className="hidden md:flex md:flex-row ">
        <input type="text" name="name" placeholder="enter your name" required className=" md:mr-100 ml-5 md:h-[100%] md:w-[40%] w-[60%] h-[10%] md:ml-9 mt-3 rounded-1xl border border-gray-200 md:mb-8 p-3 rounded-xl "></input>
        <input type="text" name="email address" placeholder="enter your email address" required className=" ml-5  w-[60%] md:h-[30%] md:w-[40%] md:ml-9 mt-3 rounded-1xl border border-gray-200 rounded-xl p-3"></input>
        </div>
        
       <h1 className="text-black md:pl-9  pl-5">Category</h1>
       <input type="text" name="category" placeholder="general inquiry" required className=" rounded-xl p-3 ml-5  w-[60%] md:h-[30%] md:w-[30%] md:ml-9 mt-3  rounded-1xl border border-gray-200"></input>
       <h1 className="text-black md:pl-9  pt-10 pl-5">Subject*</h1>
       <input type="text" name="subject" placeholder="what is this regarding?" required className=" rounded-xl p-3 ml-5 md:h-30  w-[60%]  rounded-1xl mt-3  md:w-[30%] md:ml-9 border border-gray-200"></input>
       <h1 className="text-black md:pl-9  pt-10 pl-5">Message *</h1>
       <input type="text" name="message" placeholder="Tell us how we can help you..." required className=" rounded-xl  ml-5 md:h-30  w-[60%]  rounded-1xl mt-3 p-[7%] md:w-[90%] md:ml-9 border border-gray-200"></input>
       
       <button type="submit" className="bg-green-600 md:h-20 md:w-[92%] md:mt-[5%] md:ml-[4%] rounded-2xl mt-5 ml-4 h-20 w-[89%] text-2xl text-white font-bold">
        Send Message
       </button>
       
       <br></br>
       <br></br>
       
       
      </form>
      </div>
      </div>
      </div>
      
  
  )

  
}


function Photosnew()
{
  return(
  
      <div className="bg-blue-300 md:mx-[5%] md:rounded-2xl" style={{width:"90%"}}>
      <h1>hello</h1>
      </div>
    
  )
}

function Practicetabs()
{
  const[act,setAct]=useState(0);
  const Ser=[
  {
      title: "Education",
      description: "Providing free and quality education to underprivileged children and adults.",
      features: ["School programs", " Adult Literacy", " Scholarships"],
      color: "from-blue-500 to-indigo-500",
      textcolor: "text-blue-900",
      image: "/image/education.jpg",
    },
    {
      title: "Health",
      description: "Ensuring access to health services and medical awareness for communities.",
      features: [" Medical Camps", " Health awareness", "Free medicines"],
      color: "from-green-500 to-teal-500",
      textcolor: "text-green-900",
      image: "/image/heart.jpg",
    },
    {
      title: "Employment",
      description: "Offering training and industrial employment opportunities to youth.",
      features: [" Skill development", " Job placement", " Industrial training"],
      color: "from-purple-500 to-pink-500",
      textcolor: "text-purple-900",
      image: "/image/emp.jpg",
    },
    ];
    return(
      <div>
        {Ser.map((j,ind)=>(
          <button key={ind}
          onClick={()=>setAct(ind)}
          className={`px-4 py-4 ${act===ind?`bg-gradient-to-r ${j.color} text-white`:"bg-gray-500"}`}>
            {j.title}
          </button>
        ))}

        <div>
          <h2>{Ser[act].title}</h2>
          <p className={`text-2xl ${Ser[act].textcolor}`}>{Ser[act].description}</p>
          <p>
            {Ser[act].features.map((k)=>
            (
              <div>{k}</div>
            ))}
          </p>
        </div>
      </div>

      
    )
}

function Practicetabs2()
{
  const[acti,setActi]=useState(0);
  const Serv=[
    {
      title: "Education",
      description: "Providing free and quality education to underprivileged children and adults.",
      features: ["School programs", " Adult Literacy", " Scholarships"],
      color: "from-blue-500 to-indigo-500",
      textcolor: "text-blue-900",
      image: "/image/education.jpg",
    },
    {
      title: "Health",
      description: "Ensuring access to health services and medical awareness for communities.",
      features: [" Medical Camps", " Health awareness", "Free medicines"],
      color: "from-green-500 to-teal-500",
      textcolor: "text-green-900",
      image: "/image/heart.jpg",
    },
    {
      title: "Employment",
      description: "Offering training and industrial employment opportunities to youth.",
      features: [" Skill development", " Job placement", " Industrial training"],
      color: "from-purple-500 to-pink-500",
      textcolor: "text-purple-900",
      image: "/image/emp.jpg",
    },
  ];
  return(
    <div>
      {Serv.map((l,inde)=>(
        <button key={inde}
        onClick={()=>setActi(inde)}
        className={`px-4 py-4 ${acti===inde?`bg-gradient-to-r ${l.color} text-black`:"bg-gray-500"}`}>
          {l.title}
        </button>
      ))}

      <div>
        <h2 className="text-2xl">{Serv[acti].title}</h2>
        <p className={`text-2xl ${Serv[acti].textcolor}`}>{Serv[acti].description}</p>
        <p>
          {Serv[acti].features.map((n)=>
          (
            <div>
              {n}
            </div>
          ))}
        </p>
      </div>
    </div>

    
  )
}

function Practicetab3()
{
  const[actab,setActab]=useState(0);
  const Ser=[
    {
      title: "News",
      description: "Providing free and quality education to underprivileged children and adults.",
      features: ["School programs", " Adult Literacy", " Scholarships"],
      //color: "from-blue-500 to-indigo-600",
      textcolor: "text-blue-900",
      image: "/image/education.jpg",
      color:"bg-purple-400",
    },
    {
      title: "Memorandum of association",
      description: "Ensuring access to health services and medical awareness for communities.",
      features: [" Medical Camps", " Health awareness", "Free medicines"],
      color: "from-green-500 to-teal-500",
      textcolor: "text-green-600",
      image: "/image/heart.jpg",
    },
    {
      title: "Governing council & Rules",
      description: "Offering training and industrial employment opportunities to youth.",
      features: [" Skill development", " Job placement", " Industrial training"],
      color: "from-purple-500 to-pink-500",
      textcolor: "text-purple-600",
      image: "/image/emp.jpg",
    },
    ];
    return(
      <div>
        {Ser.map((f,indexes)=>(
          <button key={indexes}
          onClick={()=>setActab(indexes)}
          className={`px-4 py-4 ${actab===indexes?`bg-gradient-to-r ${f.color}`:"bg-gray-200"}`}>
            {f.title}
          </button>
        ))}

        <div className={`ml-4 ${Ser[actab].color}`}>
          <h2>{Ser[actab].title}</h2>
          <p className={`text-black ${Ser[actab].textcolor}`}>{Ser[actab].description}</p>
          <p>
            {Ser[actab].features.map((d)=>
            (
              <div>
                {d}
              </div>
            ))}
          </p>

        </div>
         </div>
    )

}

const Tabs=()=>
{
  const [activeTab,setActiveTab] =useState('News');
  return(
  <div id="five">
    <div className="flex md:gap-3 gap-1 md:ml-[2%]">
      <button onClick={()=>setActiveTab('News')}
      className={`md:px-4 md:py-4 border border-gray-400`}>News</button>
      <button onClick={()=>setActiveTab('Memorandum')}
      className={`md:px-4 md:py-4 border border-gray-400`}>Memorandum of Association</button>
      <button onClick={()=>setActiveTab('Rules')}
      className={`md:px-4 md:py-4 border border-gray-400`}>Governing Council & Rules</button>
      
    </div>
   
    {activeTab ==='News' && <News/>}
     
      { activeTab === 'Memorandum' && <Memo/>}
      { activeTab === 'Rules' && <Governing/> }
    </div>


  )
}

function News()
{
  return(
   
    <div 
     className=" flex flex-col bg-purple-800 mt-2 w-[97%] md:ml-[2%]">
        

        <div className="bg-purple-500 md:w-[50%] mt-[2%] md:ml-[25%] w-[85%] ml-6 ">
          <h1 className="font-bold text-orange-500 text-6xl text-center pt-3">Gyan Pargas Trust</h1>
          <h1 className="text-white md:pt-9 text-2xl pb-5 "style={{paddingLeft:"7%"}}>Budhewal • Upcoming Projects Till December 2025</h1>
        </div>

        <div className=" md:flex  gap-2 mb-[5%] ml-1" md:style={{marginLeft:"8%"}}>
          <div className="bg-pink-300 rounded-2xl md:w-[30%] w-[87%] ml-5 mt-4  ">
            <h1 className="text-black font-bold text-2xl  px-5  "style={{paddingTop:"30%"}}>Girls' Hostel and</h1>
            <h1 className="text-black font-bold text-2xl px-5 ">Administrative Complex</h1>
            <h1 className="text-black pl-11 font-bold pt-4">Bhai Takht Singh Sikh Girls'</h1>
            <h1 className="text-black pl-11 font-bold pb-4 pt-2">College, Budhewal</h1>
            <h1 className="text-black md:pl-5 pt-2 pl-4">Construction of a hostel for girls</h1>
            <h1 className="text-black md:pl-5 pt-2 pl-4">pursuing graduation, alongside the</h1>
            <h1 className="text-black md:pl-5 pt-2 pl-4">administrative complex of Gyan Pargas</h1>
            <h1 className="text-black md:pl-5 pt-2 pl-4">Trust, Budhewal. This initiative</h1>
            <h1 className="text-black md:pl-5 pt-2 pl-4">combines education with modern</h1>
            <h1 className="text-black md:pl-5 pt-2 pl-4" style={{paddingBottom:"50%"}}>residential facilities.</h1>
          </div>

          <div className="bg-green-200 md:w-[30%] rounded-2xl mt-4 w-[87%] ml-5 ">
            <h1 className="text-black font-bold text-2xl  px-5  " style={{paddingTop:"28%"}}>Natural Farming Project</h1>
            <h1 className="text-black pl-11 font-bold pt-4">4 acres of fertile land adjacent to</h1>
            <h1 className="text-black pl-11 font-bold pt-2">premises</h1>
            <h1 className="text-black pt-7 md:pl-5 pl-4">Development of a natural farming</h1>
            <h1 className="text-black pt-2 md:pl-5 pl-4">project aimed to promote sustainable</h1>
            <h1 className="text-black pt-2 md:pl-5 pl-4">agriculture and innovative farming</h1>
            <h1 className="text-black pt-2 md:pl-5 pb-20 pl-4"  >ztechniques on fertile land.</h1>
          </div>

          <div className="bg-orange-100 md:w-[30%] rounded-2xl mt-4 w-[87%] ml-5 ">
            <h1 className="text-black font-bold text-2xl  px-5 " style={{paddingTop:"28%"}}>Guru Sis Marg Yatra</h1>
            <h1 className="text-black pl-11 font-bold pt-4 pb-3">Delhi to Anandpur Sahib</h1>
            <h1 className="text-black pt-2 md:pl-5 pl-4">In honor of the 350th martyrdom</h1>
            <h1 className="text-black pt-2 md:pl-5 pl-4" >anniversary of Sri Guru Tegh Bahadur</h1>
            <h1  className="text-black pt-2 md:pl-5 pl-4">Sahib Ji, organized from Gurdwara Sish</h1>
            <h1 className="text-black pt-2 md:pl-5 pl-4">Ganj, Chandni Chowk, Delhi to</h1>
            <h1 className="text-black pt-2 md:pl-5 pl-4">Gurdwara Sish Ganj, Shri Anandpur</h1>
            <h1 className="text-black pt-2 md:pl-5 pl-4">Sahib.</h1>
            <h1 className="text-orange-900 md:pl-5 pt-6 pl-4">30th October to 2nd November</h1>
            <h1 className="text-orange-900 md:pl-5 pt-3 pl-4" >2025</h1>
            <h1 className="text-black font-bold md:pl-5 pt-4 pl-4">Supported by:</h1>
            <h1 className="pt-2 md:pl-5 pl-4">• Akal Purakh Ki Fauj</h1>
            <h1 className="pt-2 md:pl-5 pl-4">• Central Singh Sabha, Chandigarh</h1>
            <h1 className="pt-2 md:pl-5 pl-4">Inspired by the devotion of Bhai</h1>
            <h1 className="pt-2 md:pl-5 pb-10 pl-4">Jaita Ji</h1>
          </div>
        </div>

        <div className="rounded-2xl bg-gray-300 md:w-[40%] md:ml-[30%] mb-3 w-[85%] ml-6">
          <h1 className="text-black text-center pt-5 pb-5">Dedicated to Education, Sustainability & Spiritual Heritage</h1>
        </div>
    </div>
  )
}

function Memo()
{
  const[var1,setVar1]=useState(false);
  const[var2,setVar2]=useState(false);
  const[var3,setVar3]=useState(false);
  const[var4,setVar4]=useState(false);
  
  
  const Aobn=[
    {
      title1:"Registered under the Indian Trusts Act, 1882. The name is officially recognized and protected.",
      title2:"Both locations are accessible during working hours (9 AM to 5 PM, Monday to Saturday).",
      title3:"Council members are elected through a democratic process during the annual general meeting.",
      title4:"Our objectives are aligned with the United Nations Sustainable Development Goals, focusing on quality education, good health, and community well-being.",
    },
  ];

  return(
    <div className="relative top-2 bg-gray-100">
      <h1 className="text-center font-bold md:text-3xl text-2xl  pt-[5%]">Memorandum of Association</h1>
      <p className="text-blue-400 text-center text-3xl  font-bold">--------</p>
      <h1 className="text-center px-2">Gyan Pargas Trust(Regd.), Ludhiana - Established for community service and development</h1>

      <div className="md:flex mt-[5%] md:ml-[5%] mx-3 gap-5 ">

        <div className="bg-white border border-gray rounded-2xl md:w-[30%] mb-5">
          <h1 className="text-black text-1xl pt-5 pl-10">1. Trust Name</h1>
          <h1 className="md:text-1xl  font-bold pl-3 pt-5" >"Gyan Pargas Trust(Regd.), Ludhiana"</h1>

          <div className="flex">

          <div className="mt-5 rounded-2xl bg-green-200 w-[23%] ml-4 md:mb-[40%] mb-5">
            <p className="text-center text-green-800 ">Irrevocable</p>
          </div>

          <div className="ml-[55%] mt-5" >
           <button 
           onClick={()=>setVar1(!var1)}
           className="text-blue-500 ">
            {var1?'Less^':'More^'}
           </button>

          </div>
          </div>
          {var1 && (
            <div className="pl-2">
              {Aobn.map((g,i)=>
              (
                <a className="text-1xl  pl-2">
                  {g.title1}
                </a>
              ))}
              </div>
          )}
          

        
        </div>
        

        <div className="bg-white border border-gray rounded-2xl md:w-[30%] mb-5">
          <h1 className="text-black text-1xl pt-5 pl-10">2. Office Headquarters</h1>

          <div className="flex">
          <div>
          <h1 className="text-1xl text-green-700 font-bold pl-3 pt-5" >Office:</h1>
          </div>
          <div className="md:ml-7 ml-3 mt-5">
          <h1>Sri Gurdwara Sahib Akal Bunga Sahib</h1>
          <h1>(Mata Shamsher Kaur) Budhewal</h1>
          <h1>Budhewal Opposite Sugar Mill, Distt.</h1>
          <h1>Ludhiana,Pin Code 141112 , India</h1>
          </div>
          </div>
          

          
          
          

          
          <div className="ml-[83%]">
           <button 
           onClick={()=>setVar2(!var2)}
           className="text-blue-500 md:pt-5">
            {var2?'Less^':'More^'}
           </button>

          </div>
          {var2 && (
            <div className="pl-2">
              {Aobn.map((f,i)=>
              (
                <a className="text-1xl pl-2">
                  {f.title2}
                </a>
              ))}
              </div>
          )}

        
        </div>


    <div className="bg-white border border-gray rounded-2xl md:w-[30%] mb-5">
          <h1 className="text-black text-1xl pt-5 pl-10">7. Governing Council</h1>
          <div className="mt-5">
            
            <div className="bg-green-100 rounded-2xl w-[90%] ml-3 mb-2 flex">
              
              <p className="p-4 " >President</p>
              <h1 className="bg-white rounded-full pl-1 w-[5%] ml-[49%] mb-5 mt-5">1</h1>
  
              
              
            </div>
            

            <div className="bg-green-100 rounded-2xl w-[90%] ml-3 mb-2 flex">
              <h1 className="p-4" >Sr./Vice Presidents</h1>
              <h1 className="bg-white rounded-full pl-1 w-[5%] ml-[31%] mb-5 mt-5">2</h1>
            </div>
            <div className="bg-green-100 rounded-2xl w-[90%] ml-3 mb-2 flex">
              <h1 className="p-4" >All Secretaries</h1>
              <h1 className="bg-white rounded-full pl-1 w-[5%] ml-[40%] mb-5 mt-5">4</h1>
            </div>
            <div className="bg-green-100 rounded-2xl w-[90%] ml-3 mb-2 flex">
              <h1 className="p-4" >Executive Members</h1>
              <h1 className="bg-white rounded-full pl-1 w-[5%] ml-[30%] mb-5 mt-5">7</h1>
            </div>
            <div className="bg-gray-200 rounded-2xl w-[90%] ml-3 mb-2">
              <h1 className="p-3" >3-year term, maximum 2 consecutive terms</h1>
            </div>
          </div>
          
          <div className="md:ml-[60%] ml-[80%]">
           <button 
           onClick={()=>setVar3(!var3)}
           className="text-blue-500 md:mt-5 md:ml-20 ">
            {var3?'Less^':'More^'}
           </button>

          </div>
          {var3 && (
            <div className="pl-2">
              {Aobn.map((a,i)=>
              (
                <a className="text-1xl pl-2">
                  {a.title3}
                </a>
              ))}
              </div>
          )}

        </div>
        </div>
        
        
        <div className="bg-white rounded-2xl w-[88%] ml-[5%]">
          <h1 className="text-black pl-20 pt-5 ">5. Aims & Objectives</h1>
          <div className="md:flex">
            <div className="bg-green-100 border border-green-400 rounded-2xl md:w-[45%] w-[90%] mt-5 md:ml-10 ml-4">
              <h1 className="text-green pl-5 pt-5 pb-5">Short Term Objectives</h1>

              <div className="flex">
                <h1 className="bg-green-400 rounded-full md:h-2 md:w-2  md:ml-5 md:mt-1 h-2 w-3 ml-4 mt-1"></h1>
              <h1 className="pl-5 pb-4">Employment through skill development programs</h1>
              </div>
               <div className="flex">
              <h1 className="bg-green-400 rounded-full md:h-2 md:w-2 md:ml-5 md:mt-1 h-2 w-3 ml-4 mt-1 "></h1>
              <h1 className="pl-5 pb-4">Summer leadership & soft skills training programs</h1>
              </div>
              <div className="flex">
              <h1 className="bg-green-400 rounded-full md:h-2 md:w-2 md:ml-5 md:mt-1 h-2 w-3 ml-4 mt-1"></h1>
              <h1 className="pl-5 pb-4">Dispensary and basic hospital health services</h1>
              </div>
            </div>
            <div className="bg-purple-100 border border-purple-400 rounded-2xl md:w-[45%] w-[90%] ml-4 mt-5 md:ml-9">
              <h1 className="text-purple pl-5 pt-5 pb-5">Long Term Objectives</h1>
              <div className="flex">
                <h1 className="bg-purple-400 rounded-full md:h-2 md:w-2 md:ml-5 md:mt-1 h-2 w-3 ml-4 mt-1 "></h1>
              <h1 className="pl-5 pb-3">Leadership development in all spheres of society</h1>
              </div>
              <div className="flex">
                <h1 className="bg-purple-400 rounded-full md:h-2 md:w-2 md:ml-5 md:mt-1 h-2 w-3 ml-4 mt-1 "></h1>
              <h1 className="pl-5 pb-3">Super specialty health services and facilities</h1>
              </div>
              <div className="flex">
                <h1 className="bg-purple-400 rounded-full md:h-2 md:w-2 md:ml-5 md:mt-1 h-2 w-3 ml-4 mt-1 "></h1>
              <h1 className="pl-5 pb-3">Education & Gurmat Study Centre establishment</h1>
              </div>
              <div className="flex">
                <h1 className="bg-purple-400 rounded-full md:h-2 md:w-2 md:ml-5 md:mt-1 h-2 w-3 ml-4 mt-1 "></h1>
              <h1 className="pl-5 pb-3">Social reforms and community development</h1>
              </div>
            </div>
            <br></br>
            
          </div>
          <div>
          <button 
           onClick={()=>setVar4(!var4)}
           className="text-blue-500 md:mt-5 md:ml-[92%] ml-[80%] ">
            {var3?'Less^':'More^'}
           </button>
           </div>
           {var4 && (
            <div className="pl-2">
              {Aobn.map((q,i)=>
              (
                <a className="text-1xl pl-10">
                  {q.title4}
                </a>
              ))}
              </div>
          )}



          </div>
          <br></br>
          <br></br>
       </div>
        
  
    
  )

}


function Box3({ events })
{
  return(


<div id="eight" className="bg-gray-50">

  {/* Header */}
  <div className="pt-[5%]">
    <h1 className="bg-blue-600 rounded-full w-10 h-10 ml-[48%]"></h1>
  </div>

  <h1 className="text-center font-bold text-blue-600 md:text-5xl text-4xl pt-2">
    Upcoming Meetings
  </h1>
  <p className="md:text-2xl text-center pt-3">
    Join us in shaping the future of our community through collaborative discussions,
  </p>
  <p className="md:text-2xl text-center md:pt-2">
    strategic planning, and meaningful engagement.
  </p>

  <button className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl text-white py-3 px-7 md:ml-[44%] ml-[32%] mt-5">
    All Meetings
  </button>

  {/* Upcoming Meetings */}

    

  {/* Saved Events */}
  <h2 className="text-2xl font-bold mt-10 ml-5">Saved Events</h2>
<div className="md:flex md:flex-wrap gap-5 md:ml-10 mx-3 mt-5">
  {events.map((event) => (
    <div key={event._id} className="rounded-2xl md:w-[47%] border border-gray-200 bg-white mb-10">
      <img
        src={event.image ? `http://localhost:5000/uploads/${event.image}` : "/image/default.jpg"}
        style={{ height: "250px", width: "100%" }}
        className="rounded-xl"
        alt={event.title}
      />
      <h1 className="font-bold text-xl pt-5 pl-6">{event.title}</h1>
      <h1 className="pl-10 pt-4">{event.date}</h1>
      <h1 className="pl-10 pt-2">{event.time}</h1>
      <h1 className="pl-10 pt-2">{event.location}</h1>
      <h1 className="pl-10 pt-2">
        {event.expectedAttendees? `${event.expectedAttendees} Expected Attendees`: "Attendees Not Specified"}
      </h1>
      <p className="pl-5 pt-5">{event.description}</p>
      <button className="text-white bg-gradient-to-r from-blue-500 to-purple-500 text-center w-[88%] py-2 ml-5 my-5">
        View Details
      </button>
    </div>
  ))}
</div>


</div>






  )
}

function EventSection()
{
  return(
    <div>
      <h1 className="font-bold text-3xl text-purple-400 text-center">Upcoming Event</h1>
    </div>
  )
}

function AddEvent()
{
  const[formdata,setFormdata]=useState({title:" ",date:" ",location:" ",description:" "});
  const[message,setMessage]=useState();
  return(
    <div>
      <h1 className="text-3xl font-bold text-center text-blue-500">Add New Event</h1>
      <form>
        <input type="text" name="Title" value="title" className="" /> 
        <input type="date" name="Date" value="date" />
        <input type="text" name="Location" value="location" />
        <input type="text" name="Description" value="description" />
        <button type="submit">Submit Button</button>
      </form>
    </div>
  )
}

function Governing()
{
  const[value,setValue]=useState(false);
  const[value1,setValue1]=useState(false);
  const Arrayofob=[
    {
      label:"The Patrons Panel consists of respected community elders who provide guidance and oversight to ensure the Trust stays true to its mission.",
      label1:"The Advisory Board includes experts in education, healthcare, community development, and legal matters who provide specialized guidance.",
    }
  ]
  return(
    
    <div className="bg-gray-100">
      
      <h1 className="text-center font-bold text-2xl pt-10">Governing Council & Rules</h1>
      <p className="text-blue-400 text-center text-4xl font-bold">------</p>
      <p className="text-center">Structure, regulations, and members of the governing body</p>

    <div className="md:grid grid-cols-2">

      <div>
 <div className="bg-white md:w-[90%] rounded-xl md:ml-[10%] mt-10 ml-2 w-[95%]">
        <h1 className="pl-20 pt-7 text-black font-bold">10. Patrons Panel</h1>
        <p className="pl-7 pt-5">Elected by the General Body to provide guidance and oversight.</p>

        <div>
        <button onClick={()=>setValue(!value)}
        className="text-blue-400 ml-6 mt-5 mb-4">
        {value?'Less Details':'More details'}</button>
      </div>
      {value && (
      <div className="pl-2 pt-2">
        {Arrayofob.map((h,i)=>
        (
          <a className="font-bold text-blue">
            {h.label}
          </a>
        ))}
        </div>
      )}
    </div>
    

    <div className="bg-white  md:w-[90%] rounded-xl md:ml-[10%] ml-2 w-[95%] mt-10">
      <h1 className="pl-20 pt-7 text-black font-bold">11. Advisory Board</h1>
     <div className="md:pl-2 pl-10">
     <span className="md:pt-10 text-green-600"> 52 specialists </span>
     appointed by GC with GB approval from different fields to meet
     </div>
      <p className="md:pl-7 pl-10">Trust objectives.</p>
      <p className="pt-4 pl-[10%]">Meets 1st Sunday of April & October</p>
      <div>
        <button onClick={()=>setValue1(!value1)}
        className="text-blue-500 pl-8 pt-3 mb-4">
          {value1?'Less details':'More details'}
        </button>
        {value1 && (
          <div>
            {Arrayofob.map((j,i)=>
            (
              <a className="pl-2 pt-2">
                {j.label1}
              </a>
            ))}
            </div>
        )}
      </div>

    </div>

    <div className="bg-white  w-[90%] rounded-xl md:ml-[10%] ml-3 mt-10">
      <h1 className="text-center font-bold text-2xl pt-5">Rules & Regulations</h1>
      <p className="text-blue-400 font-bold text-3xl text-center">-----</p>
      <div className="bg-white h-[40%] w-[90%] border border-gray-200 rounded-xl md:ml-8 ml-4 mt-10">
      <h1 className="pl-[10%] pt-5 font-bold text-xl">a) Membership</h1>

      <div className="bg-blue-100 h-[40%] w-[93%] rounded-xl md:ml-5 ml-3 mt-5">
        <h1 className="pl-10 pt-5 text-blue-800 font-bold font-2xl">Requirements</h1>
        <div className="flex mt-5">
          <h1 className="bg-blue-500 rounded-full h-2 w-2 ml-5 mt-2"></h1>
          <h1 className="pl-3 ">Age 18+ years</h1>
        </div>
        <div className="flex mt-3">
          <h1 className="bg-blue-500 rounded-full h-2 w-2 ml-5 mt-2"></h1>
          <h1 className="pl-3">Follow Sikh principles</h1>
        </div>
        <div className="flex mt-3">
          <h1 className="bg-blue-500 rounded-full h-2 w-2 ml-5 mt-2"></h1>
          <h1 className="pl-3">Full faith in Sri Guru Granth Sahib</h1>
        </div>
        <div className="flex mt-3">
          <h1 className="bg-blue-500 h-2 w-2 ml-5 mt-2 rounded-full"></h1>
          <h1 className="pl-3 pb-5">Live per Sikh Rehat Maryada</h1>
        </div>
     
     
      </div>
      <div className="bg-green-100 w-[93%] rounded-xl md:ml-5 ml-2 mt-5">
        <h1 className="pl-10 pt-5 font-bold text-xl text-green-800">Distribution (Max 125)</h1>
        <div className="bg-white w-[93%] rounded-xl md:ml-4 ml-2 mt-3">
          <h1 className="text-center font-bold text-3xl text-green-700 pt-3">30%</h1>
          <h1 className="text-center pb-3 pt-2">Women</h1>
        </div>
        <div className="bg-white w-[93%] rounded-xl md:ml-4 ml-2 mt-3">
          <h1 className="text-center font-bold text-3xl text-blue-500 pt-3">30%</h1>
          <h1 className="text-center pb-3 pt-2">Youth</h1>
        </div>
        <div className="bg-white w-[93%] rounded-xl md:ml-4 ml-2 mt-3">
          <h1 className="text-center font-bold text-3xl text-purple-500 pt-3">40%</h1>
          <h1 className="text-center pb-3 pt-2">Elders</h1>
        </div>
        <br></br>


      </div>
      <br></br>
      </div>

      <div className="bg-white h-[40%] w-[90%] border border-gray-200 rounded-xl md:ml-8 ml-4 mt-10">
      <h1 className="text-black font-bold text-xl  md:pl-15 pt-5 pl-10 ">b) Fees & Subscription</h1>
      <div className="bg-green-100 w-[93%] rounded-xl md:ml-5 ml-2 mt-5">
        <h1 className="pl-10 pt-5 font-bold text-xl text-green-800">One-time Enrollment</h1>
        <div className="bg-white w-[93%] rounded-xl md:ml-4 ml-2 mt-3">
          <div className="flex">
          <h1 className="pl-5 pt-5 text-xl">GC</h1>
          <h1 className="text-green-800 pt-5 pl-20 font-bold text-xl">₹25,000 + ₹5,000 in the first year &</h1>
          </div>
          <div className="flex">
            <h1 className="pl-5 pt-3 text-xl">Members</h1>
            <h1 className="text-green-800 pt-3 pl-7 font-bold text-xl pb-3">A further ₹5,000 every year</h1>
          </div>
        </div>

        <div className="bg-white w-[93%] rounded-xl md:ml-4 ml-2 mt-3">
        <div className="flex">
          <h1 className="pl-5 pt-3 text-xl pb-3 ">GB Members</h1>
          <h1 className="text-blue-500 font-bold text-xl pt-3 md:pl-[55%] pl-10">₹5,000</h1>
          </div>
      </div>
      <br></br>

      </div>
      <div className="bg-orange-100 w-[93%] rounded-xl ml-5 mt-5">
        <h1 className="pl-10 pt-5 font-bold text-xl text-orange-800">Annual Subscription</h1>
        <div className="bg-white w-[93%] rounded-xl ml-4 mt-3">
          <h1 className="text-orange-500 text-center font-bold text-2xl pt-5">₹5,000</h1>
          <h1 className="text-center pt-3 pb-3">Due every November</h1>
        </div>
        <br></br>
      </div>
      <div className="bg-yellow-50  w-[93%] rounded-xl ml-5 mt-5 ">
        <h1 className="text-yellow-700 pt-3 pb-3 pl-[20%]">If elevated to GC, pay difference in enrollment fee</h1>
      </div>
      <br></br>
     </div>

     <div className="bg-white h-[40%] w-[90%] border border-gray-200 rounded-xl ml-8 mt-10">
      <div className="bg-red-50 w-[93%] rounded-xl ml-4 mt-3">
        <h1 className="pl-10 pt-5 font-bold text-xl text-red-800">Automatic Removal</h1>
        <div className="flex mt-5"> 
        <h1 className="bg-red-700 h-2 w-2 rounded-full ml-5 mt-1"></h1>
         <h1 className="pl-3">Death of member</h1>
        </div>
        <div className="flex mt-5 mb-3">
        <h1 className="bg-red-700 h-2 w-2 rounded-full ml-5 mt-1 mb-3"></h1>
        <h1 className="pl-3 pb-4">Written resignation submitted</h1>
        </div>
      </div>
      <div className="bg-gray-100 w-[93%] rounded-xl ml-4 mt-3 mb-3">
        <h1 className="pl-10 pt-5 font-bold text-xl text-black">Process</h1>
        <h1 className="pl-5 pt-2">All removals processed as per Trust regulations and documented</h1>
        <h1 className="pl-5 pt-1 pb-2">officially.</h1>
      </div>
     </div>

    <br></br>
    </div>
  

    <br></br>
    </div>


    <div>
      <div className="bg-white  w-[90%] border border-gray-200 rounded-xl ml-8 mt-10">
        <h1 className="pl-20 pt-5 text-black font-bold">11. Governing Council Members</h1>

        <div className="bg-gray-100 w-[90%] rounded-xl mt-5 ml-10">
          <div className="flex">
            <h1 className="p-5 font-bold text-black">S. Khushhal Singh</h1>
            <h1 className="pt-5 pl-[18%] font-bold text-black">55</h1>
            <h1 className="text-green-400 font-bold pt-5 pl-[20%]">Sr. Vice President</h1>
          
          </div>
          <div className="flex">
            <h1 className=" pl-5 pb-2">Chandigarh</h1>
            <h1 className="pl-[29%]">Years</h1>
            <h1 className="pl-[32%]">Service</h1>
          </div>
        </div>

        <div className="bg-gray-100 w-[90%] rounded-xl mt-5 ml-10">
          <div className="flex">
            <h1 className="p-5 font-bold text-black">S. Swaran Singh</h1>
            <h1 className="pt-5 pl-[20%] font-bold text-black">60</h1>
            <h1 className="text-purple-400 font-bold pt-5 pl-[21%]">General Secretary</h1>
          
          </div>
          <div className="flex">
            <h1 className=" pl-5 pb-2">Ludhiana</h1>
            <h1 className="pl-[32%]">Years</h1>
            <h1 className="pl-[18%]">Retired Govt. Service</h1>
          </div>
        </div>

<div className="bg-gray-100 w-[90%] rounded-xl mt-5 ml-10">
          <div className="flex">
            <h1 className="p-5 font-bold text-black">Bibi Manjit Kaur</h1>
            <h1 className="p-5 font-bold text-black pl-[20%]">55</h1>
            <h1 className="text-purple-400 font-bold pt-5 pl-[22%]">Secretary (PR)</h1>
          
          </div>
          <div className="flex">
            <h1 className=" pl-5 pb-2">Ludhiana</h1>
            <h1 className="pl-[32%]">Years</h1>
            <h1 className="pl-[32%]">Teaching</h1>
          </div>
        </div>


<div className="bg-gray-100 w-[90%] rounded-xl mt-5 ml-10">
          <div className="flex">
            <h1 className="p-5 font-bold text-black">S. Jaswinder Singh</h1>
            <h1 className="p-5 font-bold text-black pl-[17%]">50</h1>
            <h1 className="text-black-400 font-bold pt-5 pl-[26%]">Member</h1>
          
          </div>
          <div className="flex">
            <h1 className=" pl-5 pb-2">Amritsar</h1>
            <h1 className="pl-[33%]">Years</h1>
            <h1 className="pl-[32%]">Advocate</h1>
          </div>
        </div>


<div className="bg-gray-100 w-[90%] rounded-xl mt-5 ml-10 mb-5">
          <div className="flex">
            <h1 className="p-5 font-bold text-black">Bibi Manjeet Kaur</h1>
            <h1 className="p-5 font-bold text-black pl-[18%]">48</h1>
            <h1 className="text-black-400 font-bold pt-5 pl-[28%]">Member</h1>
          
          </div>
          <div className="flex">
            <h1 className=" pl-5 pb-2">Ludhiana</h1>
            <h1 className="pl-[33%]">Years</h1>
            <h1 className="pl-[32%]">Housewife</h1>
          </div>
        </div>
        <button type="submit" className="rounded-xl  p-3 ml-[70%] mb-2 font-bold  text-blue-500">Download Full List</button>



      </div>

      <div>
      <div className="bg-white  w-[90%] border border-gray-200 rounded-xl ml-8 mt-10">
        <div className="flex">
        <h1 className="text-green-500 font-bold text-2xl p-5">|</h1>
        <h1 className="font-bold text-black pl-2 pt-5 text-2xl">Notification Details</h1>
        </div>

        <div className="bg-green-50 w-[90%] rounded-xl mt-5 ml-10 mb-5">
          <h1 className="font-bold text-green-700 pl-10 pt-3 text-xl">Purpose</h1>
          <div className="flex">
            <h1 className="pl-5 pt-3">As per the resolution passed by the Executive Committee of </h1>
            <h1 className="font-bold text-green-700 pl-1 pt-3">Gyan</h1>
          </div>
          <div className="flex">
            <h1 className="font-bold text-green-700 pl-5 pt-2">Pargas Trust (Regd.)</h1>
            <h1 className="pt-2 pl-1">on</h1>
            <h1 className="font-bold text-black pt-2 pl-1">21-9-2019,</h1>
            <h1 className="pt-2 pl-1">a sub-committee has been</h1>
          </div>
          <div className="flex">
            <h1 className="pl-5 pt-2">constituted to look after and manage the affairs at </h1>
            <h1 className="font-bold text-green-700 pt-2 pl-1">Dasmesh</h1>
          </div>
          <div>
            <h1 className="font-bold text-green-700 pl-5 pt-2 pb-5">Khalsa Charitable Hospital (DKCH), Ludhiana.</h1>
          </div>
        </div>

        <div className="bg-blue-100 w-[90%] rounded-xl mt-5 ml-10 mb-5">
          <h1 className="font-bold text-blue-700 pl-10 pt-3 text-xl">Committee Composition</h1>
          <div className="flex">
            <h1  className="pt-4 pl-5">The committee includes distinguished members such as </h1>
            <h1 className="pl-1 font-bold text-black pt-3">Giani</h1>
          </div>
          <h1 className="pl-1 font-bold text-black pt-3 pl-5">Kewal Singh(Sabka Jathedar Damdami Taksal) Patron, Salochan</h1>
          <h1 className="pl-1 font-bold text-black pt-3 pl-5">Bir Singh (President), S. Khushhal Singh Sr. Vice President,</h1>
          <h1 className="pl-1 font-bold text-black pt-3 pl-5">Swaran Singh (General Secretary), Jaswinder Singh Advocate</h1>
          <h1 className="pl-1 font-bold text-black pt-3 pl-5">(Legal Advisor), S. Major Singh Finance Secretary, S. Gurkirpal</h1>
          <div className="flex">
            <h1 className="pl-1 font-bold text-black pt-3 pl-5">Singh Secretary, S. Pritam Singh Joint Secretary,</h1>
            <h1 className="pt-3 pl-1"> Dr. Pushpinder</h1>
          </div>
          <h1 className="pt-3 pl-5 pb-5">Singh, Dr. Pritpal Singh, and other respected representatives.</h1>
          

        </div>

        <div className="bg-orange-100 w-[90%] rounded-xl mt-5 ml-10 mb-5">
          <h1 className="font-bold text-orange-700 pl-10 pt-3 text-xl">Scope of Work</h1>
          <div>
            <h1 className="pl-5 pt-4">To empower underprivileged children, youth, and women by</h1>
            <h1 className="pl-5 pt-3" >providing access to quality education, skill development, and</h1>
            <h1 className="pl-5 pt-3">employment opportunities, ensuring long-term socio-economic</h1>
            <h1 className="pl-5 pt-3 pb-3"> upliftment.</h1>
          </div>
        </div>

        <button type="submit" className="bg-blue-400 rounded-xl w-[40%] p-3 ml-[30%] mb-5 text-white">Download Full Notification</button>
        </div>
        </div>
    
    </div>
    </div>
    </div>
    
  )

}

function ADDMEMBER()
{
  return(
    <div className="bg-gradinet-to-r from-blue-500 to-pink-400">
      <h1>helllo</h1>
    </div>
  )
}

function PhotosNew()
{
  const[isopen,setIsopen]=useState(false);
  const[newButton,setNewButton]=useState(false);
  const[alertButton,setAlertButton]=useState(false);
  const[user,setUser]=useState();
  const[pass,setPass]=useState();

  function fun()
  {

    alert("welcome");
    setAlertButton(true);
  
  }
  const navigate = useNavigate();

 const handleOkClick = () => {

    setIsopen(false);

    navigate("/event");
  };
const [form, setForm] = useState({
      email: "",
      password: "",
    });

  const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };
  
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const r = await axios.post("http://localhost:5000/api/loginn", form);

    if (r.data.success) {
      alert("Login Successful!");
      handleOkClick();   
    }
  } catch (err) {
    alert(err.response.data.message);
  }
};


  return(
    
    
    <div id="three" className="relative bg-blue-200 mx-auto max-w-6xl min-h-screen p-20 rounded-2xl">
      <div className="flex justify-between items-center mb-6">
      <h3 className="text-3xl font-bold text-blue-900"> OUR EXECUTIVE LEADERSHIP </h3>
      <div>
   
        <button
        type="button"
        className="bg-blue-600 rounded-lg text-white px-4 py-2 font-bold hover:bg-blue-700 transition-colors"
        onClick={() => setIsopen(true)}
      >
        Add Member
      </button>

        </div>
      </div>
      {isopen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow-lg w-96">
              <h2 className="text-5xl font-bold mb-10 ml-10 text-blue-700 ">Login Please</h2>
              
              <form onSubmit={handleSubmit}>
        <p className="text-gray-600 text-xl font-bold pb-1 pl-[35%]">Email</p>
        <input
          type="email"
          name="email"
          value={form.email}
          className="border border-gray-400 rounded-xl pl-10 ml-[15%] py-3"
          onChange={handleChange}
          required
        />
        <p className="text-gray-600 text-xl font-bold pb-1 pt-5 pl-[35%]">Password</p>
        <input
          type="password"
          name="password"
          value={form.password}
          className="border border-gray-400 rounded-xl pl-10 ml-[15%] py-3"
          onChange={handleChange}
          required
        />
        <br/>
        <br></br>
        <div className="flex">
        <button type="submit" 
        className=" bg-gray-500 text-white px-4 py-2 rounded ml-[20%]">OK</button>
        <button
                onClick={() => setIsopen(false)}
                className=" bg-blue-600 text-white px-2 py-2 rounded ml-[25%]"
              >
                Close
              </button>
              </div>
      </form>
 


              
            </div>
          </div>
        )}
      
      
 {newButton && (
        <div className="mt-4 p-4 border rounded-lg shadow bg-gray-100">
          <div>
            
            <h1 className="text-lg font-semibold">Username</h1>
            <input type="text"  value={user} onChange={(e)=>setUser(e.target.value)} placeholder="enter username" className="p-1 rounded-xl"/>
            <h1 className="text-lg font-semibold">Password</h1>
            <input type="text"  value={pass} onChange={(e)=>setPass(e.target.value)} placeholder="enter username" className="p-1 rounded-xl"/>
            <br></br>
            <button type="button" className="p-2 rounded-xl" 
            onClick={fun}>ok</button>
          
            <br></br>
            <button
              onClick={() => setNewButton(false)}
              className="text-red-500 font-bold px-2 py-1 hover:text-red-700"
            >
              Close
            </button>
            
            
          </div>
          {alertButton && (
              <div>
                <h1 className="text-black font-bold">hi {user}</h1>
                </div>
            )}

          
               </div>
        
      )}

      
      
      
      
     <div className="flex">
      <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60" style={{height:"250px"}}>
        <img src="public\image\IMG-20250906-WA0008.jpg" className=" rounded-full h-20 w-20 ml-20 mt-5"/>
        <br></br>
        <p className="font-bold text-center">Giani Kewal Singh ji</p>
        <p className="text-center ">(Sabka Jathedar Takhat</p>
        <p className="text-center">Sri DAMDAMA SAHIB)</p>
        <p className="text-center text-blue-500">Patron</p>
        <p className="text-center">📱 95920-93472</p>
      </div>

      <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"250px"}}>
        <img src="public\image\IMG-20250906-WA0010.jpg" className=" rounded-full h-20 w-20 ml-20  mt-5"/>
        <br></br>
        <p className="font-bold text-center">S. Salochan bir Singh</p>
        <p className="text-center text-blue-500">President</p>
        <p className="text-center">📱 . 98724-23236</p>
      </div>


      <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"250px"}}>
        <img src="public\image\IMG-20250906-WA0009.jpg" className=" rounded-full h-20 w-20 ml-20  mt-5"/>
        <br></br>
        <p className="font-bold text-center">S. Khushal Singh</p>
        <p className="text-center text-blue-500">Sr.Vice President</p>
        <p className="text-center">📱 93161-07093</p>
      </div>

      <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"250px"}}>
        <img src="public\image\IMG-20250906-WA0009.jpg" className=" rounded-full h-20 w-20 ml-20  mt-5"/>
        <br></br>
        <p className="font-bold text-center">S. Jaswinder Singh</p>
        <p className="font-bold text-center text-blue-500">(ADVOCATE),Legal Advisor</p>
        <p className="text-center">📱98148-98802</p>
      </div>
      </div>
      
        <div className="flex">
        <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"250px"}}>
        <img src="public\image\IMG-20250906-WA0007.jpg" className=" rounded-full h-20 w-20 ml-20  mt-5"/>
        <br></br>
        <p className="font-bold text-center">S. Major Singh</p>
        <p className="text-center text-blue-500">Finance Secretary</p>
        <p className="text-center">📱98152-37030</p>
        </div>

        <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"250px"}}>
        <img src="public\image\IMG-20250906-WA0008.jpg" className=" rounded-full h-20 w-20 ml-20  mt-5"/>
        <br></br>
        <p className="font-bold text-center">S. Gurpal Singh</p>
        <p className="text-center text-blue-500">Secretary</p>
        <p className="text-center">📱 98555-51042</p>
        </div>

        <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"250px"}}>
        <img src="public\image\IMG-20250906-WA0008.jpg" className=" rounded-full h-20 w-20 ml-20  mt-5"/>
        <br></br>
        <p className="font-bold text-center">S. Pritam Singh</p>
        <p className="text-center text-blue-500">Joint Secretary</p>
        <p className="text-center">📱95920-33309</p>
        </div>



        </div>


       
      </div>
      

    
  );
}





export default Gurpargas
