let hr = document.getElementById('hour');
let min = document.getElementById('min');
let sec = document.getElementById('sec');

function displayTime(){
    let date = new Date();
     
    //getting hours, mins, secs from date
    let hour = date.getHours();
    let minute = date.getMinutes();
    let second = date.getSeconds();

    //calc of hour, minute, and second hand rotation in clock
    let hrRotation = 30*hour + minute/2;
    let minRotation = 6*minute;
    let secRotation = 6*second;

    //actual rotation of hands using the above calcs
    hr.style.transform = `rotate(${hrRotation}deg)`;
    min.style.transform = `rotate(${minRotation}deg)`;
    sec.style.transform = `rotate(${secRotation}deg)`;

}

setInterval(displayTime, 1000);