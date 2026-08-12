function showTime(){

    var dateTime = new Date();
    
    var hrs =  dateTime.getHours();
    var min =  dateTime.getMinutes();
    var sec =  dateTime.getSeconds();

    var session = document.getElementById("session");

    if(hrs >= 12){
        session.innerHTML = "AM";
    }else{
        session.innerHTML = "PM";
    };

    if(hrs > 12){
        hrs = hrs -12;
    }

    document.getElementById("hrs").innerHTML = (hrs <10? "0":"" )+ hrs;
    document.getElementById("min").innerHTML = (min < 10? "0":"")+ min;
    document.getElementById("sec").innerHTML = (sec < 10? "0":"")+ sec;
};

setInterval(showTime, 1000);