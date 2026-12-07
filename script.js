console.log('JavaScript is connected.');
/*
Protein calculator (Strength Training page)
reads the body weight from the form, then shows a daily protein range (0.7-1 g per pound)
*/
const form = document.querySelector('#protein-form');
const weightInput = document.querySelector('#weight');
const result = document.querySelector('#protein-result');

// runs when the user submits the form
form.addEventListener('submit', function (event) {
    event.preventDefault(); // stop the browser from reloading the page

    const weight = Number(weightInput.value); // input values are text, so convert to a number
    console.log("Weight entered:", weight); 

    const low = Math.round(weight * 0.7);
    const high = Math.round(weight * 1);

    // write the answer into the page (DOM manipulation)
    result.textContent = `Aim for roughly ${low}–${high} grams of protein a day.`;
});