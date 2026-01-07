const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");
const result = document.getElementById("result");

const countryList = {
    USD: "US",
    INR: "IN",
    EUR: "EU",
    GBP: "GB",
    AUD: "AU",
    CAD: "CA",
    JPY: "JP",
    CNY: "CN"
};

// Load currency options
for (let code in countryList) {
    let option1 = document.createElement("option");
    option1.value = code;
    option1.textContent = code;
    fromCurrency.appendChild(option1);

    let option2 = document.createElement("option");
    option2.value = code;
    option2.textContent = code;
    toCurrency.appendChild(option2);
}

fromCurrency.value = "USD";
toCurrency.value = "INR";
updateFlags();

function updateFlags() {
    fromFlag.src = `https://flagsapi.com/${countryList[fromCurrency.value]}/flat/64.png`;
    toFlag.src = `https://flagsapi.com/${countryList[toCurrency.value]}/flat/64.png`;
}

fromCurrency.addEventListener("change", updateFlags);
toCurrency.addEventListener("change", updateFlags);

// Swap currencies
document.getElementById("swap").addEventListener("click", () => {
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    updateFlags();
});

async function convertCurrency() {
    const amount = document.getElementById("amount").value;

    if (amount === "" || amount <= 0) {
        result.textContent = "Please enter a valid amount";
        return;
    }

    result.textContent = "Converting...";

    try {
        const response = await fetch(
            `https://api.exchangerate-api.com/v4/latest/${fromCurrency.value}`
        );
        const data = await response.json();
        const rate = data.rates[toCurrency.value];
        const convertedAmount = (amount * rate).toFixed(2);

        result.textContent = `${amount} ${fromCurrency.value} = ${convertedAmount} ${toCurrency.value}`;
    } catch (error) {
        result.textContent = "Error fetching exchange rates";
    }
}
