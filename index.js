document.addEventListener("DOMContentLoaded", function() {
  var crsr = document.querySelector("#cursor");
  var cblur = document.querySelector("#cursor-blur");
  document.addEventListener("mousemove", function(event){
    if (crsr) {
      crsr.style.left = event.clientX + "px";
      crsr.style.top = event.clientY + "px";
    }
    if (cblur) {
      cblur.style.left = (event.clientX - 200) + "px";
      cblur.style.top = (event.clientY - 200) + "px";
    }
  });
  if (window.gsap) {
    gsap.to('#nav', {
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      duration: 0.5,
      height: '100px',
      scrollTrigger: {
        trigger: '#nav',
        start: 'top -10%',
        end: 'top -11%',
        scrub: 2
      }
    });

    gsap.to('#main', {
      backgroundColor: '#000',
      scrollTrigger: {
        trigger: '#main',
        start: 'top -25%',
        end: 'top -70%',
        scrub: 2
      }
    });
  }
  var slider = document.querySelector(".poster-slider");
  var track = document.querySelector(".poster-track");
  var dotsContainer = document.querySelector(".poster-dots");
  if (slider && track && dotsContainer) {
    var slides = Array.from(track.querySelectorAll("img"));
    var total = slides.length;
    var currentIndex = 0;

    slides.forEach(function(s){ s.draggable = false; });

    var dots = [];
    for (var i = 0; i < total; i++) {
      var btn = document.createElement("button");
      btn.className = "dot";
      btn.setAttribute("aria-label", "Slide " + (i + 1));
      (function(index){
        btn.addEventListener("click", function(){
          currentIndex = index;
          showSlide(currentIndex);
          resetAuto();
        });
      })(i);
      dotsContainer.appendChild(btn);
      dots.push(btn);
    }

    if (dots[0]) dots[0].classList.add("active");

    function showSlide(index) {
      track.style.transform = "translateX(-" + (index * 100) + "%)";
      dots.forEach(function(d){ d.classList.remove("active"); });
      if (dots[index]) dots[index].classList.add("active");
    }

    var auto = setInterval(function(){ nextSlide(); }, 4000);

    function nextSlide() {
      currentIndex = (currentIndex + 1) % total;
      showSlide(currentIndex);
    }

    function resetAuto() {
      clearInterval(auto);
      auto = setInterval(function(){ nextSlide(); }, 4000);
    }

    slider.addEventListener("mouseenter", function(){ clearInterval(auto); });
    slider.addEventListener("mouseleave", function(){ resetAuto(); });

    window.addEventListener("resize", function(){ showSlide(currentIndex); });

    showSlide(0);
  }

  const pricePerHour = 350;
  const form = document.getElementById("booking-form");
  const hoursInput = document.getElementById("hours");
  const priceDisplay = document.getElementById("price-display");
  const advanceDisplay = document.getElementById("advance-display");

  function updatePrice() {
    const hours = parseInt(hoursInput.value) || 0;
    const total = hours * pricePerHour;
    const advance = Math.round(total * 0.3);
    priceDisplay.textContent = `Total Price: ₹${total}`;
    advanceDisplay.textContent = `Advance (30%): ₹${advance}`;
    return { total, advance };
  }

  hoursInput.addEventListener("input", updatePrice);
  updatePrice();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const hours = document.getElementById("hours").value;
    const { total, advance } = updatePrice();

    const msg = `Hi, this is ${name}. I want to book the turf on ${date} at ${time} for ${hours} hour(s). Total: ₹${total}, Advance (30%): ₹${advance}.`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
  });

  const navLinks = document.querySelectorAll('#nav ul li a');
  const sections = Array.from(navLinks).map(link => {
    const id = link.getAttribute('href').substring(1);
    return document.getElementById(id);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  window.addEventListener('scroll', () => {
    let scrollPosition = window.scrollY || window.pageYOffset;
    const offset = window.innerHeight / 3;
    let currentIndex = sections.findIndex(section => {
      if (section) {
        return scrollPosition + offset < section.offsetTop + section.offsetHeight;
      }
      return false;
    });
    if (currentIndex === -1) currentIndex = sections.length - 1;
    navLinks.forEach(link => link.classList.remove('active'));
    if (navLinks[currentIndex]) {
      navLinks[currentIndex].classList.add('active');
    }
  });

  window.dispatchEvent(new Event('scroll'));
});
