import React, { use } from 'react'
import { useState } from 'react';
import { FaSearch } from "react-icons/fa";
import { WiHumidity ,WiStrongWind } from "react-icons/wi";
import  cloudy from "../assets/cloudy.png"
import axios from 'axios';

function Home() {

  const [search,setSearch]=useState("")
  const [weatherData, setWeatherData] = useState(null);
  const API_KEY="4d0741dcf63b1e3641ad8dc6f4c5cbf3"
  const [loading,setLoading]=useState(false)
  const fetchWeather=async()=>{
    if(!search) return;
    setLoading(true)
    try{
     const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=${API_KEY}`)
     setWeatherData(res.data)
    console.log(res.data)
     
     
    }catch(error)
    {
     alert("city not found")
    }finally{
      setLoading(false);
    }

  };
  
  return (
    <>
    <div className='flex flex-col items-center justify-center h-screen bg-gradient-to-br from-green-950 to-black text-white'>
      {/*search bar & icons*/}
      <div className='flex items-center bg-white rounded-full px-4 py-2 mb-7 w-80 shadow-lg'>
        <input type="text"
         placeholder="Search"
         value={search}
         onChange={(e)=>setSearch(e.target.value)}
         className='flex-1 text-black outline-none px-2'
         />
        
        <FaSearch onClick={fetchWeather} className='text-gray-500 cursor-pointer'/>
      </div>

      {/*weather icons*/}
      <img src={cloudy} className='w-20 h-20 mb-4' />
 
      {/* temperature & city */}
      <h1 className='text-4xl font-bold mb-1'>{weatherData?`${weatherData.main.temp}°C`:""}</h1>
      <h2 className='text-2xl mt-2 font-semibold '>{weatherData? weatherData.name:"City"}</h2>

      {/* humidity & windspeed */}
      <div className='w-full max-w-md mt-6 flex flex-col md:flex-row items-center justify-between md:items-start '>
        <div className='flex flex-col items-center mb-4 md:mb-0'>
          <WiHumidity className='text-3xl'/>
          <span className='text-lg font-medium'>{weatherData?`${weatherData.main.humidity}%`:"--"}</span>
          <p className='text-sm'>Humidity</p>
        </div>

        <div className='flex flex-col items-center'>
          <WiStrongWind className='text-3xl'/>
          <span className='text-lg font-medium'>{weatherData?`${weatherData.wind.speed}km/h`:"--"}</span>
          <p className='text-sm'>Wind Speed</p>
        </div>
      </div> 
    </div>
    
    </>
  )
}

export default Home