// alert('welkom op mijn portfolio');
// console.log('hello op console'); 

function acceptCookies(){
  
  const knop = document.getElementById("cookie-accepteren");
  
  knop.addEventListener("click", function () {
    console.log("Er is geklikt");
    alert('cookie geaccepteerd');
    const melding = document.getElementById("cookie-melding");
    

    // Gegevens opslaan
    localStorage.setItem("cookies", "accepted");
    
    melding.style.display = "none"; 
    console.log("Cookie-melding geaccepteerd");
  });
  

}

function veranderThema(){
  const themaKnop = document.getElementById("thema-knop"); 
   
  themaKnop.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
   }); 
}

function toonCountdown(){
  const timer = document.getElementById("timer");
  
  const jarig = new Date("2027-11-08T00:00:00").getTime();
  
  function updateCountdown() {
  
      const nu = new Date().getTime();
  
      const verschil = jarig - nu;
  
      if (verschil <= 0) {
          timer.textContent = "deze datum is al geweest.";
          return;
      }
  
      const dagen = Math.floor(verschil / (1000 * 60 * 60 * 24));
  
      const uren = Math.floor((verschil % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  
      const minuten = Math.floor((verschil % (1000 * 60 * 60)) / (1000 * 60));
  
      const seconden = Math.floor((verschil % (1000 * 60)) / 1000);
  
      timer.textContent = dagen + " dagen " + uren + " uur " + minuten + " min " + seconden + " sec ";
  }
  
  updateCountdown();
  
  setInterval(updateCountdown, 1000); 
}


function toonHamburger(){
  
  const hamburgerButton = document.getElementById("hamburgerButton");
  
  const navigationMenus = document.getElementById("navigation-menus");
  
  hamburgerButton.addEventListener("click", function() {
  
      navigationMenus.classList.toggle("active");
  
  }); 
}



acceptCookies();

veranderThema();

toonCountdown();

toonHamburger();
