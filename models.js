const title = document.getElementById("modelTitle");
const carImage = document.getElementById("carImage");
const range = document.getElementById("range");
const speed = document.getElementById("speed");
const topSpeed = document.getElementById("top");
const tabs = document.querySelectorAll(".model-tab");
const techSpecsBox = document.getElementById("techSpecs");

const models = {
    s: {
        title: "MODEL S",
        image: "Screenshot 2025-12-17 182653.png",
        range: "650 km",
        speed: "2.1 s",
        top: "322 km/h",
        specs: {
            "Battery": "100 kWh",
            "Drivetrain": "AWD",
            "Power": "1020 HP",
            "Top Speed": "322 km/h",
            "0–100 km/h": "2.1 s",
            "Range (WLTP)": "650 km"
        }
    },
    3: {
        title: "MODEL 3",
        image: "Screenshot 2025-12-17 184441.png",
        range: "560 km",
        speed: "3.1 s",
        top: "261 km/h",
        specs: {
            "Battery":"82 kWh",
            "Drivetrain":"AWD",
            "Power":"510 HP",
            "Top Speed": "261 km/h",
            "0–100 km/h": "3.1 s",
            "Range (WLTP)": "560 km"
        }
    },
    x: {
        title: "MODEL X",
        image: "Screenshot 2025-12-22 183214.png",
        range: "580 km",
        speed: "2.6 s",
        top: "262 km/h",
        specs: {
            "Battery": "100 kWh",
            "Drivetrain": "AWD",
            "Power": "1020 HP",
            "Top Speed": "262 km/h",
            "0–100 km/h": "2.6 s",
            "Range (WLTP)": "580 km"
        }
    },
    y: {
        title: "MODEL Y",
        image: "Screenshot 2025-12-17 184805.png",
        range: "533 km",
        speed: "3.7 s",
        top: "250 km/h",
        specs: {
            "Battery": "75 kWh",
            "Drivetrain": "AWD",
            "Power": "534 HP",
            "Top Speed": "250 km/h",
            "0–100 km/h": "3.7 s",
            "Range (WLTP)": "533 km"
        }
    },
    cyber: {
        title: "CYBERTRUCK",
        image: "Screenshot 2025-12-17 190715.png",
        range: "800 km",
        speed: "2.9 s",
        top: "210 km/h",
        specs: {
            "Battery": "~123 kWh",
            "Drivetrain": "AWD",
            "Power": "~845 HP",
            "Top Speed": "210 km/h",
            "0–100 km/h": "2.9 s",
            "Range (WLTP)": "~800 km"
        }
    },
    roadster: {
        title: "ROADSTER",
        image: "Screenshot 2025-12-17 185140.png",
        range: "1000 km",
        speed: "1.9 s",
        top: "400+ km/h",
        specs: {
            "Battery": "200 kWh",
            "Drivetrain": "AWD",
            "Power": "1000+ HP",
            "Top Speed": "400+ km/h",
            "0–100 km/h": "1.9 s",
            "Range (WLTP)": "1000 km"
        }
    }
};
function loadModel(key) {
    const m = models[key];

    title.textContent = m.title;
    carImage.src = m.image;
    range.textContent = m.range;
    speed.textContent = m.speed;
    topSpeed.textContent = m.top;

    techSpecsBox.innerHTML = "";
    for (let spec in m.specs) {
        techSpecsBox.innerHTML += `
            <tr>
                <td>${spec}</td>
                <td>${m.specs[spec]}</td>
            </tr>
        `;
    }
}
tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        loadModel(tab.dataset.model);
    });
});

loadModel("s");
techSpecsBox.innerHTML = "";
for (let spec in m.specs) {
    techSpecsBox.innerHTML += `
        <tr>
            <td>${spec}</td>
            <td>${m.specs[spec]}</td>
        </tr>
    `;
}