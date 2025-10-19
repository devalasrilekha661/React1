import React from 'react';
import './App.css';
import Greet from './components/Greet';
import diwaliImg from './Assets/diwali.jpg'; 

function App() {
  const data =[
    {name : 'Rithusri', message : 'Happy diwali!',color:"gray",  image: diwaliImg },
    {name : 'Chervik', message : 'Happy diwali!',color:"gray", image: diwaliImg },
    {name : 'Mahalakshmi', message : 'Happy diwali!',color:"gray", image: diwaliImg },
  ]
  return (
    <div className='card'>
      <h1 style={{textAlign:'center'}}> <marquee>Greeting card</marquee></h1>
      {data.map((item,index)=>(
        <Greet key={index} name={item.name} message={item.message}
         color={item.color}
         image={item.image} />
      ))
      }
    </div>
  );
}

export default App;