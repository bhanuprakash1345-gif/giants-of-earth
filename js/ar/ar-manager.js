import { animals } from "../animals.js";

const select = document.querySelector("#ar-animal-select");
const viewer = document.querySelector("#ar-model");
const status = document.querySelector("#ar-status");
const placeholder = document.querySelector("#ar-placeholder");

function setStatus(message) {
  status.textContent = message;
  placeholder.hidden = false;
  viewer.removeAttribute("ready");
  viewer.style.display = "none";
}

async function prepareAnimal(animal) {
  viewer.removeAttribute("src");
  viewer.removeAttribute("ios-src");
  viewer.style.display = "none";
  viewer.removeAttribute("ready");

  if (!animal.modelPath || animal.arReady !== true) {
    setStatus("A verified, scale-calibrated AR model is not available for this animal yet. We will enable AR only after checking its source licence, units, orientation, ground contact and measured dimensions.");
    return;
  }

  setStatus("Checking the model asset…");
  try {
    const response = await fetch(animal.modelPath, { method: "HEAD", cache: "no-store" });
    if (!response.ok) throw new Error("Model asset not found");
    viewer.setAttribute("src", animal.modelPath);
    viewer.setAttribute("alt", animal.name + " at estimated real-world scale");
    viewer.style.display = "block";
    placeholder.hidden = true;
    viewer.setAttribute("ready", "");
  } catch (error) {
    setStatus("The 3D model file is not in the repository yet. Upload the approved GLB model first; we will then validate its units, orientation and dimensions before enabling AR.");
  }
}

for (const animal of animals) {
  const option = document.createElement("option");
  option.value = animal.id;
  option.textContent = animal.name;
  select.append(option);
}
select.value = animals[0].id;
select.addEventListener("change", () => {
  const animal = animals.find(item => item.id === select.value);
  if (animal) prepareAnimal(animal);
});
viewer.addEventListener("error", () => {
  setStatus("This model could not be displayed. Check the GLB file and its scale before trying AR again.");
});
prepareAnimal(animals[0]);
