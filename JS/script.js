 
 window.addEventListener("load", function(){
  if (this.window.AOS){
         AOS.init({
          duration:700,
          offset:200,
          once:false,
          mirror:true,

         });
  }
  else{
    console.log("AOS yuklanmadi xatolik yuz berdi")
  }
 })

window.addEventListener("scroll",function(){
  const header=this.document.querySelector("header")
  if (this.window.scrollY>20){
    header.classList.add("scrolled")
  }
  else{
    header.classList.remove("scrolled")
  }
})

/* loader start */
document.addEventListener("DOMContentLoaded", function(){
  const loader=document.querySelector(".loader");
  setTimeout(()=>{
    loader.style.opacity='0'
    loader.style.display='none'

  }, 3000);
})
/* loader end */

/* tugma  start*/
const scrollBtn = document.getElementById("scrol");
scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* right sidebar tugma */

const cartBtn = document.getElementById("cartBtn");
const shoppingCart = document.getElementById("shoppingCart");
const closeCart = document.getElementById("closeCart");

// Tugma bosilganda sidebar ochiladi
cartBtn.addEventListener("click", () => {
  shoppingCart.classList.toggle("active");
});

// X belgisi bosilganda yopiladi
closeCart.addEventListener("click", () => {
  shoppingCart.classList.remove("active");
});


/* top siedbar tugma */


function add(){
  document.getElementById("search-cart").classList.toggle("active");

}

/* Our menue */
let indikatorlar=document.querySelectorAll('.slider-indicators');
let slaydlar=document.querySelectorAll('#our-menus .our-meal');

if(slaydlar.length>0){
  slaydlar[0].classList.add('active');

}

if (indikatorlar.length>0){
  let birinchiIndikator=indikatorlar[0].querySelector('.indicators-icons');
  if(birinchiIndikator){
    birinchiIndikator.classList.add('active');
  }

}

indikatorlar.forEach((indikator,index)=>{
  indikator.addEventListener('click',()=>{

    slaydlar.forEach(slayd=>{
      slayd.classList.remove('active');
    });

    indikatorlar.forEach(ind=>{
      let ikona=ind.querySelector('.indicators-icons');
      if(ikona){
        ikona.classList.remove('active');
      }
    })
    if(slaydlar[index]){
      slaydlar[index].classList.add('active');
    }
    let bosilganIkon=indikator.querySelector('.indicators-icons');
    if(bosilganIkon){
      bosilganIkon.classList.add('active')
    }
  })
})