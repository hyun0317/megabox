// 메인메뉴 & 서브메뉴 마우스오버 언더바

let gnbDepth2 = document.querySelectorAll(".gnb-depth2");

gnbDepth2.forEach((value) => {
  let gnbDepth1 = value.previousElementSibling;
  gnbDepth1.addEventListener("mouseover", (e) => {
    gnbDepth1.style.borderBottom = "3px solid #fff";
  });
  gnbDepth1.addEventListener("mouseleave", (e) => {
    gnbDepth1.style.borderBottom = "none";
  });
  value.addEventListener("mouseover", (e) => {
    gnbDepth1.style.borderBottom = "3px solid #fff";
  });
  value.addEventListener("mouseleave", (e) => {
    gnbDepth1.style.borderBottom = "none";
  });
});

// 영화 탭별 랭킹

let buttons = document.querySelectorAll(".tab-sorting button");
let mainMovieList = document.querySelectorAll("#section01 .main-movie-list");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    for (let j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove("on");
      mainMovieList[j].style.display = "none";
    }
    buttons[i].classList.add("on");
    mainMovieList[i].style.display = "block";
  });
}

// 혜택 슬라이드

const lastIdx = 3;
let currentIdx = 0;
let cell = document.querySelectorAll("#section02 .cell");
let btnPrev = document.querySelector("#section02 .btn-prev");
let btnNext = document.querySelector("#section02 .btn-next");
let btnPause = document.querySelector("#section02 .slider-control .btn-pause");
let btnPlay = document.querySelector("#section02 .slider-control .btn-play");
let page = document.querySelectorAll("#section02 .page span");
let pageCount = document.querySelector("#section02 .page-count");
let txt = document.querySelectorAll("#section02 .position .txt");
let bg = document.querySelectorAll("#section02 .position .bg");

function buttonOpacity() {
  if (currentIdx === 0) {
    btnNext.disabled = false;
    btnPrev.disabled = true;
    btnNext.style.opacity = "1";
    btnPrev.style.opacity = "0.5";
  } else if (currentIdx === lastIdx) {
    btnNext.disabled = true;
    btnPrev.disabled = false;
    btnNext.style.opacity = "0.5";
    btnPrev.style.opacity = "1";
  } else {
    btnNext.disabled = false;
    btnPrev.disabled = false;
    btnNext.style.opacity = "1";
    btnPrev.style.opacity = "1";
  }
}

//btnNext
btnNext.addEventListener("click", function () {
  if (currentIdx < lastIdx) {
    currentIdx++;
    for (let i = 0; i <= lastIdx; i++) {
      cell[i].style.transform = "scale(0)";
      page[i].classList.remove("on");
      txt[i].style.top = "100px";
      bg[i].style.left = "450px";
    }
    cell[currentIdx].style.transform = "scale(1)";
    page[currentIdx].classList.add("on");
    txt[currentIdx].style.top = "0px";
    bg[currentIdx].style.left = "300px";
    pageCount.textContent = currentIdx + 1 + " / 4";
  }
  if (currentIdx === lastIdx && btnPause.classList.contains("on")) {
    buttonOpacity();
    currentIdx = -1;
    btnNext.disabled = false;
  } else {
    buttonOpacity();
  }
});

//btnPrev
btnPrev.addEventListener("click", function () {
  if (currentIdx > 0) {
    currentIdx--;
    for (let i = 0; i <= lastIdx; i++) {
      cell[i].style.transform = "scale(0)";
      page[i].classList.remove("on");
      txt[i].style.top = "100px";
      bg[i].style.left = "450px";
    }
    cell[currentIdx].style.transform = "scale(1)";
    page[currentIdx].classList.add("on");
    pageCount.textContent = currentIdx + 1 + " / 4";
    txt[currentIdx].style.top = "0px";
    bg[currentIdx].style.left = "300px";
  }
  buttonOpacity();
});

//btnPause
btnPause.addEventListener("click", function () {
  btnPause.classList.remove("on");
  btnPlay.classList.add("on");
  pause();
});

//btnPlay
btnPlay.addEventListener("click", function () {
  btnPlay.classList.remove("on");
  btnPause.classList.add("on");
  play();
});

let clickInterval;
function play() {
  if (btnPause.classList.contains("on")) {
    clickInterval = setInterval(function () {
      btnNext.click();
    }, 3000);
  }
}

function pause() {
  clearInterval(clickInterval);
}

play();

// 모달창 & 닫기 & 하루동안 보지 않기

const modal = document.querySelector(".modal");
const btnClose = document.querySelector(".close-btn");
const noSee = document.querySelector("#no_see");

window.onload = function () {
  const noSee = localStorage.getItem("noSee");

  if (!noSee) {
    modal.style.display = "block";
  }

  if (noSee) {
    modal.style.display = "none";
  }
};

noSee.addEventListener("change", (e) => {
  const today = new Date();

  localStorage.setItem("noSee", today.toDateString());

  modal.style.display = "none";
});

btnClose.addEventListener("click", function () {
  modal.style.display = "none";
});
