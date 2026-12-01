const DEMO_STATUS = "Deployed from local development";
const WORKSHOP_DATE = "Coming Soon";

document.querySelector("#demo-status").textContent = DEMO_STATUS;
document.querySelector("#workshop-date").textContent = `Workshop Date: ${WORKSHOP_DATE}`;

const toggleButton = document.querySelector("#toggle-checklist");
const checklist = document.querySelector("#checklist");

toggleButton.addEventListener("click", () => {
  const isHidden = checklist.classList.contains("hidden");
  if (isHidden) {
    checklist.classList.remove("hidden");
    toggleButton.textContent = "Hide Checklist";
  } else {
    checklist.classList.add("hidden");
    toggleButton.textContent = "Show Checklist";
  }
});

const fetchProfileBtn = document.querySelector("#fetch-profile");
const usernameInput = document.querySelector("#username-input");
const profileResult = document.querySelector("#profile-result");

fetchProfileBtn.addEventListener("click", async () => {
  const username = usernameInput.value.trim();
  if (!username) return;

  profileResult.classList.add("hidden");
  profileResult.innerHTML = "<p>Loading profile...</p>";
  
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) throw new Error("User not found");
    
    const data = await response.json();
    
    profileResult.innerHTML = `
      <img src="${data.avatar_url}" alt="Profile picture" />
      <h3>${data.name || data.login}</h3>
      <p>${data.bio || "No bio available"}</p>
      <p><strong>Repositories:</strong> ${data.public_repos}</p>
      <p><strong>Followers:</strong> ${data.followers}</p>
    `;
    profileResult.classList.remove("hidden");
  } catch (error) {
    profileResult.innerHTML = "<p style='color: red;'>User not found. Please check the username.</p>";
    profileResult.classList.remove("hidden");
  }
});

console.log("Workshop Hub loaded successfully");
const heading = document.querySelector(".hero h1");
const text = heading.textContent;

heading.textContent = "";

let characterIndex = 0;
const typingSpeed = 90;

function typeText() {
  if (characterIndex < text.length) {
    heading.textContent += text.charAt(characterIndex);
    characterIndex++;
    setTimeout(typeText, typingSpeed);
  }
}

typeText();
