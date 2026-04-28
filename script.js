const programmes = [
    "Pure Sciences",
    "Applied Sciences",
    "Engineering",
    "Accounting",
    "Management",
    "Arts"
];

const factors = ["Interest", "Exam", "Career", "Location", "Fees", "Explore"];

const weights = [0.30, 0.20, 0.25, 0.10, 0.10, 0.05];

// Default data (Table 1)
let values = {
    "Pure Sciences": [5,5,3,3,4,2],
    "Applied Sciences": [4,5,4,3,3,3],
    "Engineering": [4,5,5,2,5,2],
    "Accounting": [3,4,4,4,4,2],
    "Management": [3,3,3,5,3,3],
    "Arts": [2,3,2,4,2,4]
};

// Create UI sliders
const inputDiv = document.getElementById("inputs");

programmes.forEach(program => {
    const card = document.createElement("div");
    card.className = "card";

    let html = `<h4>${program}</h4>`;

    factors.forEach((factor, i) => {
        html += `
            <label>${factor}</label>
            <input type="range" min="1" max="5" value="${values[program][i]}"
            oninput="updateValue('${program}', ${i}, this.value)">
        `;
    });

    card.innerHTML = html;
    inputDiv.appendChild(card);
});

// Update values
function updateValue(program, index, value) {
    values[program][index] = Number(value);
}

let chart;

// Run model
function runModel() {

    // Step 1: Utility
    let utilities = programmes.map(p => {
        return values[p].reduce((sum, val, i) => sum + val * weights[i], 0);
    });

    // Step 2: Exponential
    let expValues = utilities.map(u => Math.exp(u));

    // Step 3: Probability
    let total = expValues.reduce((a, b) => a + b, 0);
    let probabilities = expValues.map(v => v / total);

    // Best choice
    let bestIndex = probabilities.indexOf(Math.max(...probabilities));
    document.getElementById("result").innerText =
        "🎯 Recommended Programme: " + programmes[bestIndex];

    // Chart
    const ctx = document.getElementById("chart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: programmes,
            datasets: [{
                label: 'Selection Probability',
                data: probabilities
            }]
        }
    });
}