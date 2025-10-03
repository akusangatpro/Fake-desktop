let timetowait = -1;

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
}

function openmap() {
  document.getElementById("map").style.display = "block";
}

function closenotepad() {
  document.getElementById("notepad").style.display = "none";
}

function closemap() {
  document.getElementById("map").style.display = "none";
}