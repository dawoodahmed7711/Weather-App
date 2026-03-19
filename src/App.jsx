import { useState , useEffect } from 'react'
import './App.css'
import sunny from './assets/sunny.png'
import sun from './assets/sun.png'

function App() {
  const [weather, setWeather] = useState("")
  const [city , setCity] = useState("Bahawalpur") 
  const [darkMode , setDarkMode] = useState(false)

  const fetchWeather = async () =>{
    const Apikey  ="53fa271bd5c1ce295536081bf7c3518e"
    const API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Apikey}&units=metric`
    
    const response = await fetch(API)
    const data = await response.json()
    setWeather({
      city : data.name,
      temp :  Math.round(data.main.temp),
      humidity : data.main.humidity,
      pressure : data.main.pressure,
      windspeed : data.wind.speed,
      description : data.weather[0].description,
      feels :Math.round(data.main.feels_like),
      country : data.sys.country,
      
    })
    console.log(data)
  }

  useEffect(()=>{
    fetchWeather()
  },[]) 
  const today = new Date();
  const day = today.toLocaleDateString('en-US' ,{weekday:'long'});
  const month = today.toLocaleDateString('en-US' , {month:'long'});
  const year = today.getFullYear();
  const toggeTheme = () => {
    setDarkMode(!darkMode)
  }

  
  return (
    <>
    <div className={darkMode ? "dark" : "light"} >
      <div className='header'>
        <img className='sun-logo' src={sunny} />
        <h1 className='name'>Sky Cast</h1>
      </div>

      <p className='para1'>Real-Time weather anywhere in world</p>

      <div className='search-container'>
        <input
          className='input'
          placeholder='Enter City'
          spellCheck="false"
          value={city}
          onChange={(e)=>setCity(e.target.value)}
          type='text'
          onKeyDown={(e) => {
          if (e.key === "Enter") {
              fetchWeather()
          }
           }}
        />
      </div>
      <button className='theme' onClick={toggeTheme}><i class="fa-regular fa-moon"></i></button>
      <div className='result'>
        <div className='sec-1'>
        <div className='city'>{city}</div>
        <div className='country'>{weather.country}</div>
       <div className='day-date'>{day} , {month} , {year}</div>
       <div className='temp'>{weather.temp}<span>°C</span></div>
       <div className='status'>
        <p className='sky-status'>{weather.description}</p>
        <p className='feel-like'>Feels Like {weather.feels}°C</p>
       </div>
       </div>
       <div  className='line1'></div>
       <div className='lines'>
       <div className='line2'></div>
       <div className='line3'></div>
       </div>
       <button className='thermometer'><i class="fa-solid fa-droplet"></i></button>
       <h3 className='percent1'>{weather.humidity}<span>%</span></h3>
       <p className='humidity'>Humidity</p>
       
       <button className='wind'><i class="fa-solid fa-wind"></i></button>
       <h3 className='percent2'>{weather.windspeed}<span>Kmh</span></h3>
       <p className='speed'>Wind Speed</p>
      
      
       <button className='pressure'><i class="fa-regular fa-clock"></i></button>
       <h3 className='percent3'>{weather.pressure}<span>hPa</span></h3>
       <p className='psi'>Pressure</p>
         

         <img className='img' src={sun}></img>
        
      </div>
      <p className='para2'>Created By <span>Dawood Ahmed</span></p>
      </div>
    </>

  )
}

export default App
