const endDate = "7 JAN 2026 07:38 PM";

document.getElementById('end-date').innerText = endDate;
const inputs = document.querySelectorAll('input'); // it would return a nodeList which is array like but not exactly an array so we can access or assign values using indices

function clock(){
    //to get the endDate's date and convert it into miliseconds using date object of js
    const end = new Date(endDate); //phle ky time raha hoga
    const now = new Date(); //ab ky time hai
    const diff = (end - now)/1000; //milliseconds to seconds

    //to not get the time values in negative
    if(diff < 0){ 
       return;
    }
    //convert into days -> 1 day has 24hrs and 1 hr has 60 min amd 1 min has 60 seconds so 60 min has 3600s so if we divide diff with 3600/24 with math.floor function we would get exact days left till the D-day
    inputs[0].value = Math.floor(diff / 3600 / 24); //to convert into days the quotient would be the no. of days remaining 
    inputs[1].value  = Math.floor((diff / 3600) % 24); //to get the hours we used modulus because the remainder would be the remaining hours exluding the remaining days
    inputs[2].value = Math.floor((diff /60)%60); //to get the remaining minutes
    inputs[3].value = Math.floor(diff%60); //to get the remaining seconds
}

//initial call to render the page initially for the remaining time
clock();

//to update the time after each second
setInterval(() => {
    clock();
},1000);