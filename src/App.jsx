import React,{useState} from "react";
import './App.css'

function App()
{
  const[count,setCount]=useState(100)
  const Students=["Ishita","Sneha","Talu"];
  return(

    <div>
      
      
      <Swig/>
      <Auto/>
      <Headings/>
      <Servicetabs/>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <Photos/>
      <br></br>
      <Star/>
      
      
    </div>
    
  )
}



  const Navbar = () => {
    return(
    <div>
      <h1>welcome</h1>
    </div>
    )
  }

  function Aob()
  {
    const arrofob=[
      {
        name:"ram",rno:1
      },
      {
        name:"sham",rno:2,
      }
    ]
  }

  function Dot()
  {
    const[sum,setSum]=useState(200)
    return(
      <div>
        sum is {sum}
      </div>
    )

  }

  const Fog = () => {
    const[add,setAdd]=useState(12)
    return(
      <div>
        Addtion is {add}
      </div>
    )
  }

  function Variables()
  {
    const name="Talwinder kaur Chaudhary"
    let age=20
    var city="Hoshiarpur"
    return(
      <div>
        My Name is {name}
        My Age is {age}
        i live in {city}
      </div>
    )
  }

  function Used()
  {
    const[names,setNames]=useState("Tallu")
    return(
      <div>
        Name is {names}
      </div>
    )
  }
 
  function Objects()
  {
  const User={name:"ram",rno:1}
  return(
    <div>
      {User.name}
      {User.rno}
    </div>
  )
}

function Arr()
{
  const a=[1,2,3,4,5]
  const colors=["red","blue","green"]
  return(
    <div>
      {a}
      {colors}
    </div>
  )
}

function Ar()
{
  const data=["raman","akash"]
  return(
    <div>
      {data.map((values,index)=>
      (
        <div>
          {values},
          {index}
        </div>
      ))}
    </div>
  )
}

function Arofob()
{
  const D=[
    {name:"harsh",age:13},
    {name1:"manraj",age1:12},
  ]
  return(
    <div>
     <p>{D.map((value)=><p>{value.name}{value.age}</p>)}</p>
    </div>
  )
}
   
  

function Create()
{
  const AOB=[
    {id:"one",name3:"Home"},
    {id:"two",name3:"About"},
    {id:"three",name3:"OurExecutives"},
    {id:"four",name3:"Activities"},
    {id:"five",name3:"Memorandum"},
    {id:"six",name3:"Donate"},
    {id:"seven",name3:"Contact"},
    {id:"eight",name3:"Login"}

  ];
  return(
    <div className="flex">
      
      <img src="public\image\Logo.jpg" className=" h-20 w-20"/>
     
      <div>
      <h1 className=" text-2xl pl-7 text-blue-900">GyanPargasTrust(Regd.)</h1>
     </div>
     
     <div>
      {AOB.map((v,i)=>(
        <a className={`px-2 py-2 ${v.id=='one'?'bg-blue-800':`${v.id=='eight'?'bg-green-600':'text-grey-500'}`}`}>
          {v.name3}
        </a>
              ))}
    </div>
    
    
    </div>
  )
}
  
function New()
{
  const A=[
    {name:"ram",age:19},
    {name:"ashu",age:20},
  ]
  return(
    <div>
      {A.map((v)=>(
        <div>{v.name}{v.age}</div>
      ))}
    </div>
  )
}
function Sect()
{
  return(
    <div>
      <section id="home" className="relative h-screen w-full h-[70vh] text-white "></section>
    </div>
  )
}
function Auto()
{
  return(
    <div className="relative h-[100vh] overflow-hidden">
      <video autoPlay muted loop className="absolute top-0 left-0 w-full h-full object-cover"> 
        <source src="public\image\FreeEyes.mp4" type="video/mp4"/>
      </video>
      <div className="relative z-10 text-center">
      <p className="text-green-300 mt-2 text-center "> Hello </p>
      <h1 className="text-3xl"> Building a Sustainable Future</h1>
      <p className="text-blue-900"> Join us</p>
    </div>
    </div>
  )
}
function Headings()
{
  return(
   <div className="pt-20">
      <p className="text-blue-600 text-2xl text-center ">Since January 2019</p>
      <br></br>
      <h1 className="text-blue-800 text-5xl text-center font-bold  ">About Our Mission</h1>
      <br>
      </br>
    
      <div className="flex font-bold " style={{paddingLeft:"190px"}}>
      <p className="text-blue-600 text-xl">Gyan Pargas Trust(Regd.)</p>
      <p className="text-xl px-2">is committed to serving society in the fields of </p>
      <p className="text-blue-800 text-xl px-2">Education, Health and</p>
      </div>
      <div className="flex font-bold" style={{paddingLeft:"180px"}}>
      <p className="text-blue-800 text-xl px-2"> Employment. </p> 
      <p className="text-xl px-2"> with a sincere spirit of service, we aim to uplift human values and empower </p>
      </div>
      <div className="flex font-bold" style={{paddingLeft:"180px"}}>
        <p className="text-xl px-2">communities. we are concerned not only with these areas but also with providing</p>
        <p className="text-xl text-blue-800 px-2">free education,</p>
      </div>
      <div className="flex font-bold" style={{paddingLeft:"180px"}}>
        <p className="text-xl text-blue-800 px-2">Health, Trainings up to industrial employment, and nurturiung gurmat understanding</p>
        <p className="px-2 text-xl">for the</p>
      </div>
      <div className="flex font-bold" style={{paddingLeft:"180px"}}>
        <p className="text-xl px-2">holistic development of society.</p>
      </div>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      </div>
    
  )
}
      

function Swig()
{
  const [ismenuopen,setIsmenuopen]=useState(false);

  const AR=[
    {id:"one",name4:"Home"},
    {id:"two",name4:"About"},
    {id:"three",name4:"OurExecutives"},
    {id:"four",name4:"Activities"},
    {id:"five",name4:"Memorandum"},
    {id:"six",name4:"Donate"},
    {id:"seven",name4:"Contact"},
    {id:"eight",name4:"Login"},

  ]
  return(
    
    <div className="flex">
      <div className="px-2 py-2">
      <img src="public\image\Logo.jpg" className="h-12 w-12"/>
      </div>
      <div className="px-2 py-2">
      <h1 className="text-blue-900 px-2 py-3">GyanPargasTrust(Regd.)</h1>
      </div>
      <div className="pl-40 py-5 hidden md:block">
         {AR.map((u)=>(
          <a className={`px-2 py-2 ${u.id=='one'?'bg-blue-300':
            `${u.id=='eight'?'bg-green-400':'text-grey-300'}`
          }`}>{u.name4}</a>
         ))} 
      </div>
      
      <div className="md:hidden">
        <a onClick={()=>setIsmenuopen(!ismenuopen)} className="text-grey-700 hover:text-green-600 text-4xl py-5">
          {ismenuopen==false?"☰":"✖"}</a> 
      </div>
      {ismenuopen && (
      <div className="md:hidden absolute left-0">
        <div className="px-4 py-4">
        <div>{AR.map((v)=>
        (
          <a className=" block text-green-900">
            {v.name4}
          </a>
        ))}
      </div>
      </div>
      </div>
      )}
      

      </div>
      
  )
}



function Servicetabs() {
  const [activetab, setActivetab] = useState(0);

  const Services = [
    {
      title: "Education",
      description: "Providing free and quality education to underprivileged children and adults.",
      features: ["> School programs", "> Adult Literacy", "> Scholarships"],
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
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 p-6 relative">
      <div className="w-full">
        <img
          src={Services[activetab].image}
          className="rounded-2xl w-full h-auto object-cover transition-transform duration-500"
          alt={Services[activetab].title}
        />
      </div>

      <div className="flex flex-col justify-center">
        <h1 className="text-blue-800 text-2xl font-bold text-center mb-4">Our Impact</h1>

        <p className="font-bold">
          Over the past decade, we've worked tirelessly to provide
          <span className="text-blue-800 font-bold"> Education, Health and Employment </span>
          services. Our holistic approach combines innovative solutions with community empowerment.
        </p>

        <div className="flex flex-wrap gap-2 mt-6">
          {Services.map((service, index) => (
            <button
              key={service.title}
              onClick={() => setActivetab(index)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                activetab === index
                  ? `bg-gradient-to-r ${service.color} text-white shadow-lg scale-105`
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {service.title}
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
    <div key={m}>{m}</div>
  ))}
</div>


        </div>
      </div>
      
    </div>
  );
}






function Photos()
{
  return(
    
    
    <div className="relative bg-blue-200 mx-auto max-w-6xl min-h-screen p-20 rounded-2xl">
      <div className="flex justify-between items-center mb-6">
      <h3 style={{paddingLeft:"250px" }} className="text-2xl font-bold text-blue-900 text-center"> OUR EXECUTIVE LEADERSHIP </h3>
      <button className="bg-blue-600 rounded-lg text-white px-4 py-2 font-bold hover:bg-blue-700 transition-colors"> Add Member </button>
      </div>
      
      <div className="bg-white  p-3 shadow-lg border border-gray-200 mt-6 mx-auto max-w-6xl" style={{height:"550px"}}>
     <div className="flex">
      <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60" style={{height:"210px"}}>
        <img src="public\image\IMG-20250906-WA0008.jpg" className=" rounded-full h-20 w-20 ml-20"/>
        <br></br>
        <p className="font-bold text-center">Giani Kewal Singh</p>
        <p className="text-center">Patron</p>
      </div>

      <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"210px"}}>
        <img src="public\image\IMG-20250906-WA0010.jpg" className=" rounded-full h-20 w-20 ml-20"/>
        <br></br>
        <p className="font-bold text-center">S. Salochan bir Singh</p>
        <p className="text-center">President</p>
      </div>


      <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"210px"}}>
        <img src="public\image\IMG-20250906-WA0009.jpg" className=" rounded-full h-20 w-20 ml-20"/>
        <br></br>
        <p className="font-bold text-center">S. Khushal Singh</p>
        <p className="text-center">Sr.Vice President</p>
      </div>

      <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"210px"}}>
        <img src="public\image\IMG-20250906-WA0009.jpg" className=" rounded-full h-20 w-20 ml-20"/>
        <br></br>
        <p className="font-bold text-center">S. Jaswinder</p>
        <p className="font-bold text-center"> Singh(ADVOCATE)</p>
        <p className="text-center">Legal Advisor</p>
        <p className="text-center">📱98148-98802</p>
      </div>
      </div>
      
        <div className="flex">
        <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"210px"}}>
        <img src="public\image\IMG-20250906-WA0007.jpg" className=" rounded-full h-20 w-20 ml-20"/>
        <br></br>
        <p className="font-bold text-center">S. Major Singh</p>
        <p className="text-center">Finance Secretary</p>
        <p className="text-center">📱98152-37030</p>
        </div>

        <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"210px"}}>
        <img src="public\image\IMG-20250906-WA0008.jpg" className=" rounded-full h-20 w-20 ml-20"/>
        <br></br>
        <p className="font-bold text-center">S. Gurpal Singh</p>
        <p className="text-center">Secretary</p>
        </div>

        <div className="bg-white rounded-xl  shadow-lg border border-gray-200 mt-6 w-60 ml-1" style={{height:"210px"}}>
        <img src="public\image\IMG-20250906-WA0008.jpg" className=" rounded-full h-20 w-20 ml-20"/>
        <br></br>
        <p className="font-bold text-center">S. Pritam Singh</p>
        <p className="text-center">Joint Secretary</p>
        <p className="text-center">📱95920-33309</p>
        </div>



        </div>


       
      </div>
      </div>

    
  );
}

function Newdata()
{
  return(
    <div className="bg-gradient-to-r from-green-500 to-blue-500 shadow-lg " style={{height:"850px"}}>
      
     <h1 className="text-white text-center font-bold text-5xl pt-10">Make A Donation</h1>
     <h1 className="text-white text-center text-2xl pt-2">Your donation directly funds education kits, medical supplies, and training</h1>
     <h1 className="text-white text-center text-2xl">for community-led initiatives. Every contribution makes a difference.</h1>
     <div className="bg-gradient-to-r from-green-500 to-blue-500 shadow-lg  mt-6 mx-auto max-w-4xl rounded-xl border border-gray mx-2 " style={{height:"600px"}} >
      <h1 className="text-center text-3xl font-bold pt-3">Ways To Donate</h1>
      <div className="mt-9" style={{marginLeft:"310px"}}>
        <img src="public\image\scanner2.jpg" className="rounded-2xl" style={{width:"270px"}}/>
      </div>
      <div  className="mt-5 flex" style={{marginLeft:"350px"}}>
      <h1 className="font-bold text-white">UPI :</h1> 
      <h1 className="text-white pl-2">9815237030m@pnb</h1>
      </div>
      <h1 className="text-yellow-500 text-3xl font-bold text-center pt-5">Merchant: Gyan Pargas Trust(Regd.) Ludhiana</h1>
      <h1 className="text-white text-1xl font-bold pl-5 pt-3">Bank Transfer:</h1>
      <h1 className="text-yellow-500 text-1xl font-bold pt-3 pl-5">A/c 4507000100065516, IFSC PUNB0450700</h1>
      <h1 className="text-yellow-500 pt-3 text-1xl font-bold pl-5">Branch-Rajguru Nagar,Ludhiana,Punjab(INDIA)</h1>
      <h1 className="text-white text-1xl pt-3 pl-5">Pin Code: 141012</h1>
     </div>
     
    </div>
  )
}
 function NewWindow()
 {
  return(
    <div className="bg-gradient-to-r from-green-500 to-blue-500 shadow-lg py-10 " style={{height:"850px"}}>
     <div className="max-w-7xl mx-auto px-4 ">
      <div className="text-center text-white sm:px-6 lg:px-8 px-4">
        <h2 className="text-3xl font-bold md:text-4xl">Make A Donation</h2>
        <p className="text-1xl max-w-2xl mx-autod">Your donation directly funds education, kids, medical supplies, and training</p>
        <p className="text-1xl">for community-led initiatives. Every contribution makes a difference.</p>

      </div>
     </div>
    </div>

  )
 }
function Star()
{
return(
  <div className="bg-gray-800 w-100" style={{height:"640px"}}>
    <br></br>
    <div className="flex">
    <div className="bg-gray-900 rounded-xl shadow-lg  mt-6 w-80 ml-20 " style={{height:"450px"}}>
      <br></br>
      <p className="text-2xl font-bold text-white text-center ">GYAN PARGAS</p>
      <p className="text-2xl font-bold text-white text-center ">TRUST(Regd.)</p>
      <br></br>
      <p className="text-1xl font-bold pl-8 text-white">Sri Gurdwara Sahib Akal Bunga</p>
      <p className="text-1xl font-bold pl-8 text-white">Sahib (Mata Shamsher Kaur)</p>
      <p className="text-white pl-8">Budhewal Budhewal Opposite Sugar</p>
      <p className="text-white pl-8">Mill, Distt. Ludhiana,Pin Code 141112 ,</p>
      <p className="text-white pl-8">india.</p>
      <br></br>
      <div className="flex">
      <p className="text-white pl-8">Certified in compliance with </p>
      <p className="text-white font-bold pl-2">ISO</p>
      </div>
      <p className="text-white pl-8 font-bold">9001:2015 (Quality Management</p>
      <p className="text-white pl-8 font-bold">System).</p>
      <br></br>
      
      <p className="text-white pl-8">Dedicated to serving society in</p>
      <div className="flex">
      <p className="text-green-500 font-bold pl-8">Education,Health & Employment</p>
      <p className="text-white">with</p>
      </div>
      <p className="text-white pl-8">a sincere spirit of service.</p>
    </div>
    <div>
      <br></br>
      <h1 className="text-white font-bold text-2xl pl-8">Quick Links</h1>
      <p className="font-bold text-white pl-8">__________________________________________</p>
      <br></br>
      <h1 className=" text-white text-1xl pl-8">About</h1>
      <br></br>
      <h1 className=" text-white text-1xl pl-8">Programs</h1>
      <br></br>
      <h1 className=" text-white text-1xl pl-8">Volunteer</h1>
      <br></br>
      <h1 className=" text-white text-1xl pl-8">Donate</h1>
    </div>
    <div>
      <br></br>
      <h1 className="text-white font-bold text-2xl pl-8">Programs</h1>
      <p className="font-bold text-white pl-8">__________________________________________</p>
      <br></br>
      <h1 className=" text-white text-1xl pl-8">Health</h1>
      <br></br>
      <h1 className=" text-white text-1xl pl-8">Education</h1>
      <br></br>
      <h1 className=" text-white text-1xl pl-8">Employment</h1>
      
  
    
    </div>
    <div>
      <br></br>
      <h1 className="text-white font-bold text-2xl pl-8">Follow us</h1>
      <p className="font-bold text-white pl-8">__________________________________________</p>
    </div>
    
    </div>
    <br></br>
    <p className="text-white font-bold pl-20">______________________________________________________________________________________________________________________________________________________________________________________________</p>
    <br></br>
    <div className="flex">
    <p className="text-white" style={{paddingLeft:"40%"}}>© 2025</p>
    <p className="text-green-300 font-bold">GyanPargasTrust(Regd.)</p>
    <p className="text-white">. All rights reserved.</p>
    </div>
  </div>
)
}

export default App
