 "use strict"
function Education() {
  let content =   document.getElementById('sills-content');
  content.innerHTML = `<div class="skills">
                    <h5><i class="fas fa-graduation-cap"></i> Frontend Development Certification</h5>
                    <p>Advanced JavaScript, React, and Web Technologies</p>
                </div>
                 <div class="skills">
                    <h5><i class="fas fa-graduation-cap"></i> UI/UX Design Bootcamp</h5>
                    <p>Figma, Design Thinking, User Interface Design</p>
                </div>

                <div class="skills">
                    <h5><i class="fas fa-graduation-cap"></i> Video Editing & Motion Graphics</h5>
                    <p>Adobe Creative Suite, Professional Editing Techniques</p>
                </div>`
               document.getElementById('Abtn1').classList.remove('ABctive')
               document.getElementById('Abtn2').classList.add('ABctive')
                  document.getElementById('btn3').classList.remove('ABctive')
  
   }

   function mainskills() {
     let content =   document.getElementById('sills-content');
  content.innerHTML = ` <div class="skills">
                    <h5><i class="fas fa-code"></i> Web Development</h5>
                    <p>HTML5, CSS3, JavaScript (ES6+), React, Responsive Design, DOM Manipulation, RESTful APIs</p>
                </div>
                 <div class="skills">
                    <h5><i class="fas fa-palette"></i> UI/UX Design</h5>
                    <p>Figma, Wireframing, Prototyping, User Research, Design Systems, Component Design</p>
                </div>

                <div class="skills">
                    <h5><i class="fas fa-video"></i> Media Editing</h5>
                    <p>Photo Editing, Video Editing, Motion Graphics, Color Grading, Audio Mixing</p>
                </div>`
                 document.getElementById('Abtn1').classList.add('ABctive')
               document.getElementById('Abtn2').classList.remove('ABctive')
                  document.getElementById('btn3').classList.remove('ABctive')
  
   
   }
function btn3() {
     let content =   document.getElementById('sills-content');
  content.innerHTML = ` <div class="skills">
                    <h5><i class="fas fa-briefcase"></i> Freelance Web Developer</h5>
                    <p>Built responsive websites for 15+ clients across various industries using React and modern web technologies</p>
                </div>
                 <div class="skills">
                    <h5><i class="fas fa-star"></i> Featured Projects</h5>
                    <p>E-commerce platforms, Corporate websites, SaaS applications with 98% client satisfaction rate</p>
                </div>

                <div class="skills">
                    <h5><i class="fas fa-award"></i> Achievements</h5>
                    <p>Best Developer Award 2024, UI/UX Excellence Certificate, Community Tech Leader</p>
                </div>`
                   document.getElementById('Abtn1').classList.remove('ABctive')
             
                   document.getElementById('Abtn2').classList.remove('ABctive')
                      document.getElementById('btn3').classList.add('ABctive')
  
}

   document.addEventListener("DOMContentLoaded", function() {
  const faders = document.querySelectorAll(".fade-in-section");

  const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

  const appearOnScroll = new IntersectionObserver(function(entries, observer) {
     entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
});
}, appearOptions);

  faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

  const navLinks = document.querySelectorAll('.nav-link a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navLinks.forEach(item => item.classList.remove('active'));
      this.classList.add('active');
    });
  });
});

// MODAL FUNCTIONS
function openModal(modalId) {
    event.preventDefault();
    const modal = document.getElementById(modalId);
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target == modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}
document.getElementById('HireMe').addEventListener('click', function() {
    window.open("https://wa.me/2348165164319?text=Hello%20Solomon,%20I%20came%20across%20your%20portfolio%20and%20I%E2%80%99m%20interested%20in%20hiring%20you%20for%20a%20project.%20Please%20let%20me%20know%20when%20you%E2%80%99re%20available%20to%20discuss%20further.", "_blank");
})