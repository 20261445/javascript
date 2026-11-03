var now = new Date();
var firstday = new Date("2007-04-29");
document.querySelector("#start-date").innerText =
    firstday.getFullYear() + "년 " + (firstday.getMonth() + 1) + "월 " + firstday.getDate() + "일" +" 부터";
var toNow = now.getTime();
var toFirst = firstday.getTime();
var passedTime = toNow - toFirst;
var passedDay = Math.floor(passedTime / (1000 * 60 * 60 * 24));
document.querySelector("#account").innerText = passedDay + "일";

calcDate(100);
calcDate(200);
calcDate(365);
calcDate(700);
calcDate(1000);

function calcDate(day) {
    var future = toFirst + day * (1000 * 60 * 60 * 24);
    var someday = new Date(future);
    var year = someday.getFullYear();
    var month = someday.getMonth() + 1;
    var date = someday.getDate();
    document.querySelector("#day" + day).innerText = someday.getFullYear() + "년 " + (someday.getMonth() + 1) + "월 " + someday.getDate() + "일";
}
