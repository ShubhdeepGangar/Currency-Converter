const countryList = {
    AFN: "af",
    AED: "ae",
    ARS: "ar",
    AUD: "au",
    BDT: "bd",
    BHD: "bh",
    BRL: "br",
    CAD: "ca",
    CHF: "ch",
    CNY: "cn",
    CZK: "cz",
    DKK: "dk",
    EGP: "eg",
    EUR: "eu",
    GBP: "gb",
    HKD: "hk",
    HUF: "hu",
    IDR: "id",
    ILS: "il",
    INR: "in",
    JPY: "jp",
    KRW: "kr",
    KWD: "kw",
    LKR: "lk",
    MXN: "mx",
    MYR: "my",
    NGN: "ng",
    NOK: "no",
    NPR: "np",
    NZD: "nz",
    OMR: "om",
    PKR: "pk",
    PLN: "pl",
    QAR: "qa",
    RUB: "ru",
    SAR: "sa",
    SEK: "se",
    SGD: "sg",
    THB: "th",
    TRY: "tr",
    USD: "us",
    ZAR: "za"
};
const fromDropdown = document.querySelector('#from');
const toDropdown = document.querySelector('#to');
const fromFlag = document.querySelector("#fromFlag");
const toFlag = document.querySelector("#toFlag");
const form = document.querySelector("form");
const conversionResult = document.querySelector("#result");
const rateContent = document.querySelector("#rateContent");

function updateFlag(dropdown, flag) {
    const currencyCode = dropdown.value;
    const countryCode = countryList[currencyCode];

    flag.src = `https://flags.restcountries.com/v5/w160/${countryCode}.png`
}

fromDropdown.addEventListener('change', () => {
    updateFlag(fromDropdown, fromFlag);
    updateRates();
});
toDropdown.addEventListener('change', () => {
    updateFlag(toDropdown, toFlag)
    updateRates();
});



// API

const url = "https://v6.exchangerate-api.com/v6/apikey/latest/USD";

async function getData() {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Failed to fetch exchange rates");
    }
    const data = await response.json();
    return (data.conversion_rates);
}

let ratesObj;

async function initialize() {
    try {
        ratesObj = await getData();
        updateRates();
    }
    catch (error) {
        console.log(error);
        rateContent.textContent = "Unable to fetch exchange rates";
    }
}
initialize();

function updateRates() {
    if (!ratesObj) return;

    const fromCurrency = ratesObj[fromDropdown.value];
    const toCurrency = ratesObj[toDropdown.value];
    const exchangeRates = toCurrency / fromCurrency;

    rateContent.textContent = `1 ${fromDropdown.value} = ${exchangeRates.toFixed(2)} ${toDropdown.value}`;
    conversionResult.textContent = `Result : 0 ${fromDropdown.value} = 0 ${toDropdown.value}`
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!ratesObj) {
        conversionResult.textContent = "Exchange rates unavailable. Please try again.";
        return;
    }
    const fromCurrency = ratesObj[fromDropdown.value];
    const toCurrency = ratesObj[toDropdown.value];
    const amount = Number(document.querySelector("#amount").value);
    const conversion = (amount * (toCurrency / fromCurrency)).toFixed(2);
    console.log(conversion);
    conversionResult.textContent = `Result : ${amount} ${fromDropdown.value} = ${conversion} ${toDropdown.value}`;
})
