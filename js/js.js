console.log('연결')
var swiper1 = new Swiper('.swiper1', {
  slidesPerView: 4,
  // spaceBetween: 30,

  navigation: {
    nextEl: '.s1 .swiper-button-next',
    prevEl: '.s1 .swiper-button-prev',
  },
  
});

var swiper2 = new Swiper('.swiper2', {
  slidesPerView: 6,
  slidesPerGroup: 2,
  spaceBetween: 20,
  loop:true,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

  navigation: {
    nextEl: '.s4 .swiper-button-next',
    prevEl: '.s4 .swiper-button-prev',
  },
  
});