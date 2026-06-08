function showSection(sectionId){

const sections =
document.querySelectorAll(".content");

sections.forEach(section => {

section.classList.remove("active");

});

document.getElementById(sectionId)
.classList.add("active");

}

function toggleDetails(button){

const details =
button.nextElementSibling;

if(details.style.display === "block"){

details.style.display = "none";

button.innerText = "View Details";

}

else{

details.style.display = "block";

button.innerText = "Hide Details";

}

}