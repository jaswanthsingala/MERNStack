const API_BASE = "http://localhost:5000/api";

function getQueryParam(name){
const params=new URLSearchParams(window.location.search);
return params.get(name);
}

document.addEventListener("DOMContentLoaded",()=>{

/* HOME PAGE EVENTS */

const homeEventsContainer=document.getElementById("homeEventsContainer");

if(homeEventsContainer){

fetch(`${API_BASE}/users/events`)
.then(res=>res.json())
.then(events=>{

homeEventsContainer.innerHTML="";

events.forEach(ev=>{

const card=document.createElement("div");

card.className="home-event-card";

card.innerHTML=`
<h3>${ev.name}</h3>
<p>${new Date(ev.date).toLocaleDateString()}</p>
<p>${ev.location}</p>
<button onclick="openEvent('${ev._id}')">View Event</button>
`;

homeEventsContainer.appendChild(card);

});

});

}

/* EVENTS PAGE */

const eventsContainer=document.getElementById("eventsContainer");

if(eventsContainer){

fetch(`${API_BASE}/users/events`)
.then(res=>res.json())
.then(events=>{

eventsContainer.innerHTML="";

events.forEach(ev=>{

const card=document.createElement("div");

card.className="event-card";

card.innerHTML=`
<h3>${ev.name}</h3>
<p>${new Date(ev.date).toLocaleDateString()}</p>
<p>${ev.location}</p>
<a href="event-details.html?id=${ev._id}">View Details</a>
`;

eventsContainer.appendChild(card);

});

});

}

/* EVENT DETAILS */

const details=document.getElementById("details");
const registerBtn=document.getElementById("registerBtn");

if(details){

const id=getQueryParam("id");

fetch(`${API_BASE}/users/events/${id}`)
.then(res=>res.json())
.then(ev=>{

details.innerHTML=`
<h2>${ev.name}</h2>
<p>Date: ${new Date(ev.date).toLocaleDateString()}</p>
<p>Time: ${ev.time}</p>
<p>Location: ${ev.location}</p>
`;

});

if(registerBtn){

registerBtn.addEventListener("click",()=>{

window.location=`event-register.html?id=${id}`;

});

}

}

});

/* OPEN EVENT */

function openEvent(eventId){

window.location=`event-details.html?id=${eventId}`;

}