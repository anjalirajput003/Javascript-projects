let hour = document.getElementById('hour');
let min = document.getElementById('min');
let sec = document.getElementById('sec');

function showTime(){
    let date = new Date();

    let hrs = date.getHours();
    let mins = date.getMinutes();
    let secs = date.getSeconds();

    hour.value = Math.floor(hrs);
    min.value = Math.floor(mins);
    sec.value = Math.floor(secs);
}

showTime();

setInterval(()=>{
    showTime();
},1000);