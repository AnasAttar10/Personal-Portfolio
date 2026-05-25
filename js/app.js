let portfolioData = [];
let bioData = {};

async function bootApp() {
  try {
    const resBio = await fetch("./data/aboutMeData.json");
    bioData = await resBio.json();

    const resProj = await fetch("./data/projectsData.json");
    portfolioData = await resProj.json();

    drawBioPanel();
    populateTileGrid();
    wireScrollControls();
    attachFormHandlers();

    if (portfolioData.length > 0) {
      showProjectDetail(portfolioData[0]);
    }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Failed fetching JSON data:", err);
  }
}

document.addEventListener("DOMContentLoaded", bootApp);

function drawBioPanel() {
  const container = document.getElementById("aboutMe");

  const textNode = document.createElement("p");
  textNode.textContent = bioData.aboutMe || "Default bio description.";

  const wrapDiv = document.createElement("div");
  wrapDiv.className = "pf-photo-wrap";

  const photo = document.createElement("img");
  // Using new URL for Parcel compatibility with static images
  const imgSrc = bioData.headshot ? bioData.headshot.replace("../images/", "") : "headshot_placeholder.webp";
  photo.src = new URL(`../images/${imgSrc}`, import.meta.url).href;
  photo.alt = "My Photo";

  wrapDiv.appendChild(photo);
  container.appendChild(textNode);
  container.appendChild(wrapDiv);
}

function populateTileGrid() {
  const grid = document.getElementById("projectList");

  portfolioData.forEach((item) => {
    const tile = document.createElement("div");
    tile.className = "pf-proj-tile";
    tile.id = item.project_id;
    tile.setAttribute("data-cy", "project-card");

    const imgName = item.card_image ? item.card_image.replace("../images/", "") : "card_placeholder_bg.webp";
    const bgUrl = new URL(`../images/${imgName}`, import.meta.url).href;
    tile.style.backgroundImage = `url(${bgUrl})`;
    tile.style.backgroundSize = "cover";

    const titleEl = document.createElement("h4");
    titleEl.textContent = item.project_name || "Unknown Project";

    const descEl = document.createElement("p");
    descEl.textContent = item.short_description || "More details...";

    tile.appendChild(titleEl);
    tile.appendChild(descEl);

    tile.addEventListener("click", () => showProjectDetail(item));
    grid.appendChild(tile);
  });
}

function showProjectDetail(entry) {
  const panel = document.getElementById("projectSpotlight");
  const textGroup = document.getElementById("spotlightTitles");

  const imgName = entry.spotlight_image ? entry.spotlight_image.replace("../images/", "") : "spotlight_placeholder_bg.webp";
  const bgUrl = new URL(`../images/${imgName}`, import.meta.url).href;
  panel.style.backgroundImage = `url(${bgUrl})`;
  panel.style.backgroundSize = "cover";

  textGroup.replaceChildren();

  const titleNode = document.createElement("h3");
  titleNode.textContent = entry.project_name;

  const descNode = document.createElement("p");
  descNode.textContent = entry.long_description || "No description given.";

  const linkNode = document.createElement("a");
  linkNode.href = entry.url || "#";
  linkNode.textContent = "View more details";
  linkNode.target = "_blank";

  textGroup.appendChild(titleNode);
  textGroup.appendChild(descNode);
  textGroup.appendChild(linkNode);
}

function wireScrollControls() {
  const grid = document.getElementById("projectList");
  const btnPrev = document.querySelector(".nav-btn--prev");
  const btnNext = document.querySelector(".nav-btn--next");

  const mediaCheck = window.matchMedia("(max-width: 768px)");
  const step = 200;

  function handlePrev() {
    if (mediaCheck.matches) {
      grid.scrollBy({ left: -step, behavior: "smooth" });
    } else {
      grid.scrollBy({ top: -step, behavior: "smooth" });
    }
  }

  function handleNext() {
    if (mediaCheck.matches) {
      grid.scrollBy({ left: step, behavior: "smooth" });
    } else {
      grid.scrollBy({ top: step, behavior: "smooth" });
    }
  }

  btnPrev.addEventListener("click", handlePrev);
  btnNext.addEventListener("click", handleNext);
}

function attachFormHandlers() {
  const formEl = document.getElementById("formSection");
  const inputEmail = document.getElementById("contactEmail");
  const inputMsg = document.getElementById("contactMessage");
  const countDisplay = document.getElementById("charactersLeft");

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexInvalid = /[^a-zA-Z0-9@._-]/;

  function onMessageInput() {
    const currentLen = inputMsg.value.length;
    countDisplay.textContent = `Characters: ${currentLen}/300`;
    if (currentLen > 300) {
      countDisplay.classList.add("error");
    } else {
      countDisplay.classList.remove("error");
    }
  }

  function onSubmit(event) {
    event.preventDefault();

    let isOk = true;
    const errEmail = document.getElementById("emailError");
    const errMsg = document.getElementById("messageError");

    errEmail.textContent = "";
    errMsg.textContent = "";

    const emailVal = inputEmail.value;
    if (!emailVal) {
      errEmail.textContent = "Email is required.";
      isOk = false;
    } else if (!regexEmail.test(emailVal)) {
      errEmail.textContent = "Please enter a valid email address.";
      isOk = false;
    } else if (regexInvalid.test(emailVal)) {
      errEmail.textContent = "Email contains illegal characters.";
      isOk = false;
    }

    const msgVal = inputMsg.value;
    if (!msgVal) {
      errMsg.textContent = "Message cannot be empty.";
      isOk = false;
    } else if (msgVal.length > 300) {
      errMsg.textContent = "Message exceeds 300 characters.";
      isOk = false;
    } else if (regexInvalid.test(msgVal)) {
      errMsg.textContent = "Message contains illegal characters.";
      isOk = false;
    }

    if (isOk) {
      alert("Form validation passed successfully!");
      formEl.reset();
      countDisplay.textContent = "Characters: 0/300";
    }
  }

  inputMsg.addEventListener("input", onMessageInput);
  formEl.addEventListener("submit", onSubmit);
}
