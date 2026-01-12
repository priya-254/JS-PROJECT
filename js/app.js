// Form start

var form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  var name = document.querySelector("#name").value.trim();
  var email = document.querySelector("#email").value.trim();
  var contact = document.querySelector("#contact").value.trim();
  var nameError = document.querySelector(".nameError");
  var emailError = document.querySelector(".emailError");
  var contactError = document.querySelector(".contactError");
  var emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  var contactReg = /^[6-9]\d{9}$/;

  var errors = {};
  if (!name) {
    errors.name = "Please enter your name";
  }

  if (!email) {
    errors.email = "Please enter your Email i'd";
  } else if (!emailReg.test(email)) {
    errors.email = "Please enter your valid email";
  }

  if (!contact) {
    errors.contact = "Please enter your contact number";
  } else if (!contactReg.test(contact)) {
    errors.contact = "Please enter your valid contact";
  }

  nameError.innerText = errors.name || "";
  emailError.innerText = errors.email || "";
  contactError.innerText = errors.contact || "";

  if (Object.keys(errors).length == 0) {
    alert("Form Submitted Successfully");
    form.reset();
  }
});

// Form End

// Image gallery Start

var thumbnail = document.querySelector("#thumbnail img");
var images = document.querySelectorAll(".other_images img");

for (image of images) {
  console.log(image);
  image.addEventListener("click", function (event) {
    thumbnail.src = event.target.src;
  });
}

// Image gallery End

// Slider Satrt

var btn = document.querySelectorAll(".btns i");
var item = document.querySelectorAll(".items");
var count = 0;

btn[1].addEventListener("click", function () {
  if (item.length - 4 < count) return;
  count++;
  for (data of item) {
    data.style.transform = `translateX(-${count * 100}%)`;
  }
});

btn[0].addEventListener("click", function () {
  if (count == 0) return;
  count--;
  for (data of item) {
    data.style.transform = `translateX(-${count * 100}%)`;
  }
});

// Slider End

// color picker start

var main = document.querySelector(".main");
var overlay = document.querySelector(".overlay");

var message = [
  "Copied",
  "Good job",
  "Well Done",
  "Nice",
  "Great",
  "Awesome",
  "Perfect",
  "Superb",
  "Excellent",
  "Fantastic",
  "Brilliant",
  "Amazing",
  "Incredible",
  "Outstanding",
  "remarkable",
  "Exceptional",
  "Impressive",
  "Marvelous",
  "Stunning",
];

for (var i = 0; i <= 20; i++) {
  var box = document.createElement("div");
  box.classList.add("box");
  var r = parseInt(Math.random() * 256)
    .toString(16)
    .padStart(2, "0");
  var g = parseInt(Math.random() * 256)
    .toString(16)
    .padStart(2, "0");
  var b = parseInt(Math.random() * 256)
    .toString(16)
    .padStart(2, "0");

  var code = "#" + r + g + b;
  box.style.backgroundColor = code;

  box.innerText = code;

  main.appendChild(box);

  box.addEventListener("click", function (event) {
    overlay.style.transform = "scale(1)";
    overlay.style.backgroundColor = event.target.style.backgroundColor;

    overlay.innerText = message[Math.floor(Math.random() * message.length)];

    setTimeout(function () {
      overlay.style.transform = "scale(0)";
    }, 1000);
  });
}

// color picker end

// accordion start

var faqs = document.querySelectorAll(".faq");

faqs.forEach((faq) => {
  faq.addEventListener("click", () => {
    faqs.forEach((item) => {
      if (item !== faq) item.classList.remove("active");
    });
    faq.classList.toggle("active");
  });
});

// accordion end

// to-do start

var inp = document.querySelector("#inp");
var btn = document.querySelector(".inp-btn button");
var list = document.querySelector("#list");

btn.addEventListener("click", function (event) {
  if (inp.value == "") return alert("input type kre");

  var li = document.createElement("li");
  li.innerHTML = `<span>${inp.value}</span><i class="fa-solid fa-xmark"></i>`;
  list.appendChild(li);
  inp.value = "";
});

list.addEventListener("click", function (event) {
  if (event.target.tagName === "I") {
    event.target.parentElement.remove();
  } else if (event.target.tagName === "SPAN") {
    event.target.parentElement.classList.toggle("complete");
  }
});

// to-do end
