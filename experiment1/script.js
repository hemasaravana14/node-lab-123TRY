// Roll number: 123TRY
// Lab: Node JS
// Experiment: 1
// Saved on: 1 Jan 2027, 10:21 am

function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);
