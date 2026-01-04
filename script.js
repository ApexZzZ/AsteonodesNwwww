/* NAV TOGGLE */
function toggleNav() {
  const overlay = document.getElementById("nav-overlay");
  overlay.classList.toggle("active");
}

/* COMPANY SUBMENU */
function toggleCompany() {
  const sub = document.getElementById("company-sub");
  const arrow = document.getElementById("company-arrow");
  if(sub.style.maxHeight) { sub.style.maxHeight = null; arrow.textContent="›"; }
  else { sub.style.maxHeight=sub.scrollHeight+"px"; arrow.textContent="⌄"; }
}

/* COPY COUPON */
function copyCoupon() {
  navigator.clipboard.writeText("ENDERCLOUD2.0");
  alert("Coupon code copied!");
}

/* CLOSE COUPON & MOVE CONTENT UP */
function closeCoupon() {
  const wrapper = document.querySelector(".banner-wrapper");
  const banner = document.getElementById("coupon-banner");
  const height = banner.offsetHeight;

  // Animate height collapse
  wrapper.style.height = height + "px";
  requestAnimationFrame(()=>{ wrapper.style.height = "0px"; });

  // Hide banner after transition
  setTimeout(()=>{ banner.style.display = "none"; }, 350);
}

/* SCROLL PARALLAX */
window.addEventListener("scroll",()=>{
  const banner = document.getElementById("coupon-banner");
  if(banner.style.display!=="none"){
    const scrollY = window.scrollY;
    banner.style.transform = `translateY(-${scrollY*0.5}px)`;
  }
  function toggleNav() {
  document.getElementById("nav-overlay").classList.toggle("active");
  document.querySelector(".hamburger-svg").classList.toggle("active");
}
window.addEventListener("scroll", () => {
  const header = document.querySelector(".glass-header");

  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
});