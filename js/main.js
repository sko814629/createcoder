const menuBar = document.querySelector('.menu-bar');
const nav = document.querySelector('.nav');

if (menuBar && nav) {
    menuBar.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });
}


const toggleButtons = document.querySelectorAll('.toggle-btn');

toggleButtons.forEach(button => {
    button.addEventListener('click', () => {
        const allFaqItems = document.querySelectorAll('.faq-answer');
        const allButtons = document.querySelectorAll('.toggle-btn');

        const faqItem = button.closest('.faq-item');
        const answer = faqItem.querySelector('.faq-answer');

        const isAlreadyActive = answer.classList.contains('active');

    
        allFaqItems.forEach(a => a.classList.remove('active'));
        allButtons.forEach(b => (b.textContent = '+'));

    
        if (!isAlreadyActive) {
            answer.classList.add('active');
            button.textContent = '-';
        }
    });
});
// document.querySelector('.scroll-indicator').addEventListener('click', function () {
 
//   this.classList.add('active');


//   document.querySelector('#footer').scrollIntoView({
//     behavior: 'smooth'
//   });
// });


// const dropdown = document.querySelector(".dropdown");

// const fqa_answer  = document.querySelector(".fqa-answer");

// dropdown.addEventListener("click" , ()=>{
//     fqa_answer.classList.toggle("show")
// })
const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(dropdown => {
  dropdown.addEventListener("click", () => {
    const fqa_answer = dropdown.closest(".fqa-ans").querySelector(".fqa-answer");
    fqa_answer.classList.toggle("show");
  });
});

const scroll_indicator = document.querySelector(".scroll-indicator");
const hero = document.querySelector(".hero");

scroll_indicator.addEventListener("click", () => {
  hero.classList.toggle("dark_light");
});
  
