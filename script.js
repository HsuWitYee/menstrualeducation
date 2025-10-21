function search_item() {
  let searchItem = document
    .getElementById("search_input")
    .value.toLowerCase()
    .trim();
  let cards = document.querySelectorAll("#tab_accessories .card");

  cards.forEach((card) => {
    if (!card.innerHTML.toLowerCase().includes(searchItem)) {
      card.style.display = "none";
    } else {
      card.style.display = "block";
    }
  });
}

function search_pro() {
  let searchMed = document
    .getElementById("search_med")
    .value.toLowerCase()
    .trim();
  let cards = document.querySelectorAll("#tab_products .card");

  cards.forEach((card) => {
    if (!card.innerHTML.toLowerCase().includes(searchMed)) {
      card.style.display = "none";
    } else {
      card.style.display = "block";
    }
  });
}

function search_drink() {
  let searchFood = document
    .getElementById("search_food")
    .value.toLowerCase()
    .trim();
  let cards = document.querySelectorAll("#tab_foods .card");

  cards.forEach((card) => {
    if (!card.innerHTML.toLowerCase().includes(searchFood)) {
      card.style.display = "none";
    } else {
      card.style.display = "block";
    }
  });
}

function search_aca() {
  let searchEdu = document
    .getElementById("search_edu")
    .value.toLowerCase()
    .trim();
  let cards = document.querySelectorAll("#tab_education .card");

  cards.forEach((card) => {
    if (!card.innerHTML.toLowerCase().includes(searchEdu)) {
      card.style.display = "none";
    } else {
      card.style.display = "block";
    }
  });
}

function search_doc() {
  let searchHos = document
    .getElementById("search_doc")
    .value.toLowerCase()
    .trim();
  let cards = document.querySelectorAll("#tab_doctors .card");

  cards.forEach((card) => {
    if (!card.innerHTML.toLowerCase().includes(searchHos)) {
      card.style.display = "none";
    } else {
      card.style.display = "block";
    }
  });
}
