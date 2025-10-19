import "./style.css";

// let BtnDark = document.getElementById("BrnDark");

let ModalClick = document.getElementById("ModalClick") as HTMLDivElement;
let modal = document.getElementById("modal") as HTMLDivElement;
let CreatTack = document.getElementById("CreatTack") as HTMLDivElement;
let TodoDiv = document.getElementById("TODO-Div") as HTMLDivElement;
let DoingDiv = document.getElementById("DoingDiv") as HTMLDivElement;
let DoneDiv = document.getElementById("DoneDiv") as HTMLDivElement;

ModalClick.addEventListener("click", function () {
  modal.classList.remove("hide");
});

CreatTack.addEventListener("click", function (e) {
  modal.classList.add("hide");
  e.stopPropagation();
});
