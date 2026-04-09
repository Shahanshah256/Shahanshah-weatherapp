 async function weather (){
    let cityName=document.getElementById('city').value.trim();
    if(cityName==''){
      alert("Enter a city name");
      return;
    }

    // alert(cityName);
 let key='0d7183c6d5c7df1256b12e383916e914';
 const url=`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${key}&units=metric`;
   let res=await fetch(url)
   let data=await res.json()
   console.log(data)
   let city=data.name
   let temp=data.main.temp
   let wind=data.wind.speed
   let humidity=data.main.humidity

document.getElementById('cn').innerHTML=`CityName := ${cityName}`;
console.log(city);
//cityName.innerHTML=`CityName := ${cityName}`;
//sidhe id ko target krke hmm kux bhi chenges kr sakte  hai 
document.getElementById('temp').innerHTML=`${temp}.temp`;
console.log(temp);
document.getElementById('ws').innerHTML=`${wind}.wind`;
console.log(wind);
document.getElementById('hdty').innerHTML=`${humidity}.humidity`;
console.log(humidity);

let a=data.weather[0].main
console.log(a);
let img=document.getElementById('img');
if(a=='Clouds'){
   img.setAttribute ('src','img/clouds.png')
}
 else if(a=="Clear"){
    img.setAttribute ('src','img/clear.png')
}
else if(a=="Snow"){
   img.setAttribute ('src','img/snow.png')

}

else if(a=="Rain"){
   img.setAttribute ('src','img/rain.png')

}

 }

 


//https://api.openweathermap.org/data/2.5/weather?q=lucknow&appid=0d7183c6d5c7df1256b12e383916e914






// async function weather (){
//     let cityName=document.getElementById('city').value;

//     // alert(cityName);
//  let key='0d7183c6d5c7df1256b12e383916e914';
//  const url=`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${key}&units=metric`;

// let res=await fetch(url);
// let data=await res.json();
// let city=data.name
// let temp=data.main.temp
// let wind=data.wind.speed
// let hdty=data.main.humidity

// document.getElementById('city').innerHTML=`${cityName}.city`;
// document.getElementById('temp').innerHTML=`${temp}.temp`;
// document.getElementById('wind').innerHTML=`${wind}.wind`;
// document.getElementById('hdty').innerHTML=`${hdty}.humidity`;

// let a=data.weather[0].main;
// let img=document.getElementById('img');

// if(a=='Clouds'){
//    img.setAttribute('src','/img./clouds.png')
// }

// }























//  async function weather (){
//     let cityName=document.getElementById('city').value;

//     // alert(cityName);
//  let key='0d7183c6d5c7df1256b12e383916e914';
//  const url=`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${key}&units=metric`;
//    let res=await fetch(url);
//    let data= await res.json();
//    let temp=data.main.temp;
//    let city=data.name;
//    let wind=data.wind.speed;
//    let humidity=data.main.humidity;
   
//    document.getElementById('cn').innerHTML=`${city} City`;
//    let a=data.weather[0].main;
//    let img=document.getElementById('img');
//    if(a=='Clouds'){
//        img.setAttribute('src','img/clouds.png');
//    }
//    document.getElementById('temp').innerHTML=`${temp} ℃`;
//    document.getElementById('ws').innerHTML=`${wind} KM`;
//    document.getElementById('hdty').innerHTML=`${humidity} Humidity`;
// }