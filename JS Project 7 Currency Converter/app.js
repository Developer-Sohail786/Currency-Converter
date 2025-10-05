const BASE_URL = "https://open.er-api.com/v6/latest/USD";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (let currcode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currcode;
    newOption.value = currcode;

    if (select.name === "from" && currcode === "USD") {
      newOption.selected =
        "selected"; /*It is setting the default value and instead of "selected", we can also write "true"*/
    } else if (select.name === "to" && currcode === "INR") {
      newOption.selected = true;
    }

    select.append(newOption);
  }
  //   calling the updateflag function everytime there is a change in the select
  select.addEventListener("change", (evt) => {
    updateflag(evt.target);
  });
}

// for changing the country flag
const updateflag = (element) => {
  let countrycode = element.value; /*prints the countrycode*/
  let currcode = countryList[countrycode]; /*prints the currency code*/
  let newSrc = `https://flagsapi.com/${currcode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click", async (evt) => {
  evt.preventDefault(); /* to prevent the default behaviour of the form while submitting*/
  let amount =
    document.querySelector("form input"); /*storing input in the var amount*/
  let amtval = amount.value; /*displaying the amount*/

  if (amtval === "" || amtval < 1) {
    amtval = 1;
    amount.value = 1;
  }
  let from = fromcurr.value.toUpperCase();
  let to = tocurr.value.toUpperCase();
  const URL = `https://open.er-api.com/v6/latest/${from}`;

  let response = await fetch(URL);
  let data = await response.json();

  let rate = data.rates[to];
  let finalAmt = (amtval * rate).toFixed(2); /*to round a decimal no till 2*/

  msg.innerText = `${amtval} ${from} = ${finalAmt} ${to}`; /*it is not important to write in the following order*/
});
