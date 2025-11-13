const CountryName = document.getElementById("searchInput");
const CountryCode = document.getElementById("countryCode");
const Suggestions = document.getElementById("suggestions");
const Countries = document.getElementsByClassName("countries");
const AddCountryBtn = document.querySelector(".add-country-btn");
const title = document.getElementById("title");
const map_countries = document.querySelectorAll("path");
const f_countryName = document.getElementById("f_countryName");
const f_countryCode = document.getElementById("f_countryCode");
const f_btn = document.getElementById("float_add");
let hasMatch = false;
let hovered = false;
let clicked_country = null;
let partiallyMatched = false;

function searchCountry() {
  const input = CountryName.value.toLowerCase().trim();
  hasMatch = false;
  partiallyMatched = false;
  Suggestions.style.display = "none";
  if (input.length === 0) {
    Array.from(Countries).forEach((country) => {
      country.style.display = "none";
    });
    AddCountryBtn.disabled = true;
  } else {
    Array.from(Countries).forEach((country) => {
      const country_name = country.innerHTML.toLowerCase();
      if (input == country_name) {
        CountryCode.value = country.id;
        hasMatch = true;
        clicked_country = document.querySelector(`path[id='${CountryCode.value}']`);
        clicked_country.style.fill = "#397d3bff";
        updatePreviousClick();
      }
      if (country_name.includes(input)) {
        country.style.display = "block";
        partiallyMatched = true;
      } else {
        country.style.display = "none";
      }
    });
  }
  if (partiallyMatched && !hasMatch) {
    Suggestions.style.display = "block";
  }
  if (hasMatch) {
    AddCountryBtn.disabled = false;
    Suggestions.style.display = "none";
  } else {
    AddCountryBtn.disabled = true;
  }
}

Array.from(Countries).forEach((country) => {
  country.addEventListener("click", (e) => {
    CountryName.value = e.target.innerText;
    CountryCode.value = e.target.id;
    Suggestions.style.display = "none";
    AddCountryBtn.disabled = false;
    hasMatch = true;
    clicked_country = document.querySelector(`path[id='${CountryCode.value}']`);
    clicked_country.style.fill = "#397d3bff";
    updatePreviousClick();
  });
});
map_countries.forEach((country) => {
  country.addEventListener("mouseover", (e) => {
    title.innerText = e.target.getAttribute("title");
    title.style.display = "block";
  });
  country.addEventListener("click", (e) => {
    const country_id = e.target.id;
    const country_name = e.target.getAttribute("title");
    f_countryName.value = country_name;
    f_countryCode.value = country_id;
    f_btn.style.display = "block";
    clicked_country = country;
    updatePreviousClick();
    country.style.fill = "#397d3bff";
  });
});

function updatePreviousClick() {
  map_countries.forEach(p => {
    if (p !== clicked_country) {
      if (Array.from(visitedCountries).some(c => c.country_code === p.id)) {
        p.style.fill = "#b0e6a0"
      }
      else {
        p.style.fill = "#383d46";
      }
    }
  });
}

document
  .getElementsByClassName("ag-canvas_svg")[0]
  .addEventListener("mouseleave", () => {
    title.style.display = "none";
  });

window.addEventListener("load", () => {
  Array.from(visitedCountries).forEach((country) => {
    const countryElement = document.querySelectorAll(
      `[id='${country.country_code}']`
    )[1];

    if (countryElement) {
      countryElement.style.fill = "#b0e6a0";
      countryElement.style.stroke = "#397d3bff";
    }
  });
});
