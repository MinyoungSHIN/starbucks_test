const searchEl = document.querySelector('.search'); // document는 HTML 전체를 의미
const searchInputEl = searchEl.querySelector('input');

searchEl.addEventListener('click', function () { //search라는 div 요소(클래스)를 클릭하면 어떤 함수를 실행할 거고, 우리는 그 함수를 핸들러라고 부른다.
    searchInputEl.focus(); // input 요소를 포커스하겠다는 의미(이 인풋을 선택해)
});

searchInputEl.addEventListener('focus', function () { // input 요소에 포커스가 되면, 두번째 함수가 실행될 것이고, 이 함수를 핸들러라고 한다.
    searchEl.classList.add('focused'); // searchEl 요소에 focused라는 클래스를 추가해라
    searchInputEl.setAttribute('placeholder', '통합검색'); // input 요소에 placeholder라는 속성을 추가하고, 그 값은 '통합검색'으로 지정해라
});

searchInputEl.addEventListener('blur', function () { // input 요소에 포커스가 되면, 두번째 함수가 실행될 것이고, 이 함수를 핸들러라고 한다.
    searchEl.classList.remove('focused'); // searchEl 요소에 focused라는 클래스를 추가해라
    searchInputEl.setAttribute('placeholder', ''); // input 요소에 placeholder라는 속성을 추가하고, 그 값은 '통합검색'으로 지정해라
});



// BADGE (gsap javascript 애니메이션 사용하기)
const badgeEl = document.querySelector('header .badges');
const toTopEl = document.querySelector('#to-top');

window.addEventListener('scroll', _.throttle(function () {
    console.log(window.scrollY);
    if (window.scrollY > 500) {
        //배지 숨기기
        // gsap.to(요소, 지속시간, 옵션);
        gsap.to(badgeEl, .6, { //gsap이라는 javascript 애니메이션 라이브러리를 이용해서 to 메서드로 애니메이션을 동작시키고, 동작시키는 요소는 badgeEl요소이고, 그 요소가 0.6초동안 실행되고, 애니메이션은 opacity가 0으로 점점 투명해진다.
            opacity: 0,
            display: 'none' 
        })
        //버튼 보이기
        gsap.to(toTopEl, .2, {
            x: 0
        });
    } else {
        //배지 보이기
        gsap.to(badgeEl, .6, {
            opacity: 1,
            display: 'block'
        })
        //버튼 숨기기
        gsap.to(toTopEl, .2, {
            x: 100
        });
    }
}, 300));
// 0.3초 단위로 부하를 줘서 실행되도록 하는 것(throttle 라이브러리 사용)
// _.throttle(함수, 시간(ms))

//TOP버튼 클릭 시, 최상단으로 이동
toTopEl.addEventListener('click', function() {
    gsap.to(window, .7, {
        scrollTo: 0 //스크롤 위치를 0px 지점으로 옮겨라
    });
});


// 순차적 애니메이션
const fadeEls = document.querySelectorAll('.visual .fade-in');
fadeEls.forEach(function(fadeEl, index) {
    gsap.to(fadeEl, 1, {
        delay: (index + 1) * .7, //0.7, 1.4, 2.1, 2.8 뒤에 실행
        opacity: 1
    });
});


//스와이퍼 (위로 올라가는 애니메이션)
//new Swiper(선택자, 옵션)
new Swiper('.notice-line .swiper', {
    direction: 'vertical',
    autoplay: true,
    loop: true
}); // javascript 생성자(javascript의 클래스)

//new Swiper(선택자, 옵션)
new Swiper('.promotion .swiper', {
    slidesPerView: 3, //한번에 보여줄 슬라이드 개수
    spaceBetween: 10, //슬라이드 사이 여백
    centeredSlides: true, // 1번 슬라이드가 가운데 보이기
    loop: true,
    autoplay: {
        delay: 3000
    },
    pagination: {
        el: '.promotion .swiper-pagination', //페이지 번호 요소 선택자
        clickable: true    
    },
    navigation: {
        prevEl:'.promotion .swiper-prev',
        nextEl:'.promotion .swiper-next'
    }
});

new Swiper('.awards .swiper', {
    autoplay: true,
    loop: true,
    spaceBetween: 30,
    slidesPerView: 5,
    navigation: {
        prevEl:'.awards .swiper-prev',
        nextEl:'.awards .swiper-next'   
    }
});

const promotionEl = document.querySelector('.promotion');
const promotionToggleBtn = document.querySelector('.toggle-promotion');
let isHidePromotion = false;
promotionToggleBtn.addEventListener('click', function(){
    isHidePromotion = !isHidePromotion
    if (isHidePromotion) {
        promotionEl.classList.add('hide');
    } else{
        promotionEl.classList.remove('hide');
    }
});

// 범위 랜덤 함수(소수점 2자리까지)
function random(min, max) {
  // `.toFixed()`를 통해 반환된 문자 데이터를,
  // `parseFloat()`을 통해 소수점을 가지는 숫자 데이터로 변환
  return parseFloat((Math.random() * (max - min) + min).toFixed(2))
}

//유튜브 영상 부유하는 애니메이션
function floatingObject(selector, delay, size) {
    gsap.to(selector, random(1.5, 2.5), {
        y: size,
        repeat: -1,
        yoyo: true,
        ease: Power1.easeInOut,
        delay: random(0, 1.5)
    });
}
floatingObject('.floating1', 1, 15);
floatingObject('.floating2', .5, 15);
floatingObject('.floating3', 1.5, 20);


const thisYear = document.querySelector('.this-year');
thisYear.textContent = new Date().getFullYear(); // 2024 (현재 연도 자동 계산)

