//====================================
//IYUNGA SECONDARY SCHOOL
//MAIN JAVASRIPT
//===============================

//1.WELCOME MESSAGE
console.log("Welcome to Iyunga secondary school!");

//2.SHOW CURRENT YEAR
const footer=document.querySelector("footer");
if(footer){
    const year=document.createElement("p");
    year.innerHTML=
    "©"+new Date().getFullYear()+
    "Iyunga secondary School. All Rights Reserved.";

    footer.appendChild(year);
}
//=========================================
//3.ACTIVE NAVIGATION LINK
//====================================

const currentPage =
window.Location.pathname.split("/").pop();

const navlinks =document.querySelectorAll("nav a")

navlinks.forEach(function(link){
    const linkpage= link.getAtttibute("href");
if (linkpage===currentPage){
    link.Style.backgroundcolor="#006400";
link.Style.color="white";
}
});

//===================================
//4.LEARN MORE BUTTON
//===================================
const learMoreButton=
document.querySelector(".button");

if(learnMoreButton){
    learnMoreButton.addEventListener("click",function()
    {
console.log("Learn More button clicked");
    })
}
//===========================================
//5.CARD CLICK EFFECT
//==========================================
const heading=document.querySelector(".card");

cards.forEach(function(card){
  card.addEventListener("click",function(){

    card.style.transform ="scale(1.03)";

    setTimeout(function(){

           card.style.transform ="scale(1)";
    },200);
  });
});

//==================================
//6.WELCOME MESSAGE
//=================================
constheading= document.querySelector(".hero h3");
if(heading) {
    heading.addEventListener("click",function(){
        alert(
            "Welcome to Iyunga Secondary School!"
        );
    })
}
//===================================
//7. CONTACT FORM
//==============================
 constcontactForm=
    document.querySelector("form");

    if(contactform){
        contactform.addEventListener("submit",
        function(event){
            event.preventDefault();
            alert(
                "Thank you for contacting Iyunga Secondary School!"
            );
            contactform.reset();
        });
    }
//===================================
//8.GALLERY IMAGE
//===================================

constgalleryImages=
  document.querySelectorAll("img");
  galleryImage.forEach(function(){
    Image.addEventListener("click",function(){
        Image.style.transform="scale(1.1)";
        setTimeout(function(){
            image.style.transform="scale(1)";
        },500);
    })
  })
//========================================
//9.WELCOME CONSOLE MESSAGE
//========================================

console.log(
    "Welcome to Iyunga Secondary School"
);