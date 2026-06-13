// ============================================================
// Step 2: Welcome Visitor Message
// ============================================================
alert("Welcome to my portfolio website!");


// ============================================================
// Step 3: Profile Class
// ============================================================
class Profile {
    constructor(name, role) {
        this.name = name;
        this.role = role;
    }

    introduce() {
        return `${this.name} - ${this.role}`;
    }
}

const profile = new Profile("Mon Chivorn", "Frontend Developer");
console.log("Profile:", profile.introduce());


// ============================================================
// Step 4: Getter and Setter
// ============================================================
class User {
    constructor(name) {
        this._name = name;
    }

    get name() {
        return this._name;
    }

    set name(value) {
        this._name = value;
    }
}

const user = new User("Nova");
console.log("User name (initial):", user.name);

user.name = "John";
console.log("User name (updated):", user.name);


// ============================================================
// Step 5: Inheritance
// ============================================================
class Skill {
    constructor(name) {
        this.name = name;
    }
}

class ProgrammingSkill extends Skill {
    constructor(name) {
        super(name);
    }
}

const skill = new ProgrammingSkill("JavaScript");
console.log("Skill:", skill.name);


// ============================================================
// Step 6: Show / Hide About Me Section
// ============================================================
document
    .getElementById("toggleAbout")
    .addEventListener("click", () => {
        const about = document.getElementById("aboutText");
        about.classList.toggle("hidden");
    });


// ============================================================
// Step 7: Add Skills Dynamically
// ============================================================
// These elements are injected into the Skills section dynamically
const skillsSection = document.getElementById("skills");
const skillsInner = skillsSection.querySelector(".max-w-6xl");

// Create input, button, and list
const skillInput = document.createElement("input");
skillInput.type = "text";
skillInput.id = "skillInput";
skillInput.placeholder = "Enter Skill";
skillInput.className = "border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 mr-2";

const addSkillBtn = document.createElement("button");
addSkillBtn.id = "addSkillBtn";
addSkillBtn.textContent = "Add Skill";
addSkillBtn.className = "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700";

const skillList = document.createElement("ul");
skillList.id = "skillList";
skillList.className = "mt-4 list-disc list-inside text-gray-700 space-y-1";

// Add a label above the input
const addSkillLabel = document.createElement("p");
addSkillLabel.textContent = "Add a new skill:";
addSkillLabel.className = "text-gray-700 font-medium mt-8 mb-2";

skillsInner.appendChild(addSkillLabel);
skillsInner.appendChild(skillInput);
skillsInner.appendChild(addSkillBtn);
skillsInner.appendChild(skillList);

addSkillBtn.addEventListener("click", () => {
    const input = document.getElementById("skillInput");
    if (input.value.trim() === "") return;

    const li = document.createElement("li");
    li.textContent = input.value;
    document.getElementById("skillList").appendChild(li);
    input.value = "";
});


// ============================================================
// Step 8 & 9: Promise + Async / Await
// ============================================================
function loadPortfolio() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                name: "Mon Chivorn",
                role: "Fullstack Developer"
            });
        }, 2000);
    });
}

async function getPortfolio() {
    console.log("Loading portfolio data...");
    const data = await loadPortfolio();
    console.log("Portfolio data loaded:", data);
}

getPortfolio();


// ============================================================
// (Old simple contact form handler removed — replaced by
// validated contactForm handler in Lab 03 section below)
// ============================================================


// ============================================================
// Step 11: Browser BOM
// ============================================================
console.log("Screen Width:", screen.width);
console.log("Screen Height:", screen.height);
console.log("User Agent:", navigator.userAgent);


// ============================================================
// Step 12: Cookies
// ============================================================
document.cookie = "visitor=Student";
console.log("Cookies:", document.cookie);


// ============================================================
// Lab 03: Web Storage, Geolocation, Fetch/Axios, JSON, Validation
// ============================================================

// Web Form Validation API

const contactForm = document.getElementById("contactForm");
const ageInput = document.getElementById("age");
const ageError = document.getElementById("ageError");
const formResult = document.getElementById("formResult");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!ageInput.checkValidity()) {
        ageError.textContent = ageInput.validationMessage;
        return;
    }

    ageError.textContent = "";

    formResult.textContent = "Message sent successfully!";

    localStorage.setItem(
        "contactName",
        document.getElementById("name").value
    );

    sessionStorage.setItem(
        "draftMessage",
        document.getElementById("message").value
    );

    contactForm.reset();
});

// localStorage

const visitorName = document.getElementById("visitorName");
const saveLocalBtn = document.getElementById("saveLocalBtn");
const localResult = document.getElementById("localResult");

localResult.textContent =
    localStorage.getItem("visitorName") || "No data";

saveLocalBtn.addEventListener("click", function () {
    localStorage.setItem("visitorName", visitorName.value);

    localResult.textContent =
        localStorage.getItem("visitorName");

    visitorName.value = "";
});

// sessionStorage

const draftMessage = document.getElementById("draftMessage");
const saveSessionBtn = document.getElementById("saveSessionBtn");
const sessionResult = document.getElementById("sessionResult");

sessionResult.textContent =
    sessionStorage.getItem("draftMessage") || "No draft";

saveSessionBtn.addEventListener("click", function () {
    sessionStorage.setItem("draftMessage", draftMessage.value);

    sessionResult.textContent =
        sessionStorage.getItem("draftMessage");

    draftMessage.value = "";
});

// Geolocation API

const locationBtn = document.getElementById("locationBtn");
const locationResult = document.getElementById("locationResult");

locationBtn.addEventListener("click", function () {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        locationResult.textContent =
            "Geolocation is not supported by this browser.";
    }
});

function showPosition(position) {
    locationResult.innerHTML = `
        <p><strong>Latitude:</strong> ${position.coords.latitude}</p>
        <p><strong>Longitude:</strong> ${position.coords.longitude}</p>
    `;
}

function showError() {
    locationResult.textContent =
        "Unable to get location. Please allow location permission.";
}

// Fetch API

const fetchBtn = document.getElementById("fetchBtn");
const axiosBtn = document.getElementById("axiosBtn");
const apiResult = document.getElementById("apiResult");

fetchBtn.addEventListener("click", function () {
    apiResult.innerHTML =
        "<p class='col-span-3 text-center'>Loading with Fetch API...</p>";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("HTTP Error");
            }
            return response.json();
        })
        .then(function (data) {
            displayUsers(data.slice(0, 6));
        })
        .catch(function (error) {
            apiResult.innerHTML =
                `<p class="text-red-600">${error}</p>`;
        });
});


// Axios

axiosBtn.addEventListener("click", function () {
    apiResult.innerHTML =
        "<p class='col-span-3 text-center'>Loading with Axios...</p>";

    axios
        .get("https://jsonplaceholder.typicode.com/users/1")
        .then(function (response) {
            displayUsers([response.data]);
        })
        .catch(function (error) {
            apiResult.innerHTML =
                `<p class="text-red-600">${error}</p>`;
        });
});

// Display API Data

function displayUsers(users) {
    apiResult.innerHTML = "";

    users.forEach(function (user) {
        const card = document.createElement("div");

        card.className = "border rounded-lg p-6 shadow bg-gray-50";

        card.innerHTML = `
            <h3 class="text-xl font-bold text-gray-900 mb-2">
                ${user.name}
            </h3>

            <p class="text-gray-600">
                ${user.email}
            </p>

            <p class="text-sm text-blue-600 mt-3">
                ${user.company.name}
            </p>
        `;

        apiResult.appendChild(card);
    });
}

// JSON.parse()

document
    .getElementById("parseBtn")
    .addEventListener("click", function () {

        const jsonText =
            `{
                "name": "John",
                "age": 25,
                "skills": ["HTML", "CSS", "JavaScript"]
            }`;

        const objectData = JSON.parse(jsonText);

        document.getElementById("parseResult").textContent =
            "Name: " + objectData.name + "\n" +
            "Age: " + objectData.age + "\n" +
            "Skills: " + objectData.skills.join(", ");
    });


// JSON.stringify()
document
    .getElementById("stringifyBtn")
    .addEventListener("click", function () {

        const student = {
            name: "Anna",
            age: 22,
            isStudent: true,
            skills: ["HTML", "Tailwind CSS", "JavaScript"]
        };

        const json = JSON.stringify(student, null, 2);

        document.getElementById("stringifyResult").textContent = json;
    });