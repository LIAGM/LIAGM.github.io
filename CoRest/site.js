"use strict";

for (const comparison of document.querySelectorAll("[data-comparison]")) {
  const slider = comparison.querySelector("input");
  const updateSplit = () => {
    comparison.style.setProperty("--split", `${slider.value}%`);
  };
  slider.addEventListener("input", updateSplit);
  updateSplit();
}

const galleryDataset = document.querySelector("#gallery-dataset");
const galleryScene = document.querySelector("#gallery-scene");
const galleryMethod = document.querySelector("#gallery-method");
const galleryRestored = document.querySelector("#gallery-restored");
const galleryBefore = document.querySelector("#gallery-before");
const galleryLabel = document.querySelector("#gallery-label");

function showScene() {
  const scene = restorationScenes.find(({ id }) => id === galleryScene.value);
  const methodName = galleryMethod.selectedOptions[0].text;
  galleryRestored.src = `assets/${scene.id}-corest.webp`;
  galleryRestored.alt = `${scene.content} restored by CoRest`;
  galleryBefore.src = `assets/${scene.id}-${galleryMethod.value}.webp`;
  galleryBefore.alt = `${scene.content}, ${methodName}`;
  galleryLabel.textContent = methodName;
}

function updateScenes() {
  const scenes = restorationScenes.filter(({ dataset }) => dataset === galleryDataset.value);
  galleryScene.replaceChildren(...scenes.map(({ id, content }) => new Option(content, id)));
  showScene();
}

galleryDataset.addEventListener("change", updateScenes);
galleryScene.addEventListener("change", showScene);
galleryMethod.addEventListener("change", showScene);
updateScenes();

const metricDataset = document.querySelector("#metric-dataset");
const metricFraction = document.querySelector("#metric-fraction");
const metricCaption = document.querySelector("#metric-caption");
const metricBody = document.querySelector("#metric-body");

function showMetrics() {
  const firstMetric = 1 + Number(metricDataset.value) * 4;
  const datasetName = metricDataset.selectedOptions[0].text;
  metricCaption.textContent = `${datasetName} · ${metricFraction.value}% degraded views`;
  const rows = restorationResults[metricFraction.value].map((scores) => {
    const row = document.createElement("tr");
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = scores[0];
    row.append(label);
    row.classList.toggle("corest-row", scores[0] === "CoRest");
    for (const score of scores.slice(firstMetric, firstMetric + 4)) {
      row.insertCell().textContent = score;
    }
    return row;
  });
  metricBody.replaceChildren(...rows);
}

metricDataset.addEventListener("change", showMetrics);
metricFraction.addEventListener("change", showMetrics);
showMetrics();
