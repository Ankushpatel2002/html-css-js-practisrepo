let active = true;

let mysong=new Audio("imeges/Routine Ringtone Download - MobCup.Com.Co.mp3")
function fun()
{
if (active){
    mysong.play();
    active=false;
}
else{
    mysong.pause();
    active=true;
}
}
