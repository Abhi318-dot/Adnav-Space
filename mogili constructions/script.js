function contactWhatsApp(){
let phone="919652300706";
let message="Hello I need construction details";
window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,'_blank');
}

function toggleMenu(){
document.getElementById("nav").classList.toggle("show");
}

function toggleFaq(e){
let p=e.nextElementSibling;
p.style.display=p.style.display==="block"?"none":"block";
}
// booking submit
function submitForm(e){
e.preventDefault();
alert("Booking Submitted! We will contact you soon.");
}

// scroll animation
const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
});

document.querySelectorAll(".animate").forEach(el=>{
observer.observe(el);
});
