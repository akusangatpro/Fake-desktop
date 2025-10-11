let timetowait = -1;
let data = "";

setInterval(closeloading, 1000);
document.getElementById("loadingsc").style.display = "block";
document.getElementById("loadingtxt").style.display = "block";

function closeloading() {
  timetowait = 1;
  if (timetowait === 1) {
    document.getElementById("loadingsc").style.display = "none";
    document.getElementById("loadingtxt").style.display = "none";
    document.getElementById("dekstop").style.display = "block";
    document.getElementById("taskbar").style.display = "block";
    document.getElementById("appIcon").style.display = "block";
  }
}

function opennotepad() {
  document.getElementById("notepad").style.display = "block";
  
  const data = localStorage.getItem('p');
  
  document.getElementById('txt').value = data || "";

}

function openmap() {
  document.getElementById("map").style.display = "block";
}

function closenotepad() {
  document.getElementById("notepad").style.display = "none";
  const data = document.getElementById('txt').value;
  localStorage.setItem('p', data);
  console.log(localStorage.getItem('p'));
}

function closemap() {
  document.getElementById("map").style.display = "none";
}

