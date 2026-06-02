// Open Saved Properties Modal
function openSaved() {
  document.getElementById("savedModal").style.display = "block";
  updateSavedDisplay();
}

// Close Saved Properties Modal
function closeSaved() {
  document.getElementById("savedModal").style.display = "none";
}

// Saved Properties Logic
let savedProperties = JSON.parse(localStorage.getItem('savedProperties')) || []; // Corrected localStorage handling

function saveProperty(propertyName, price) {
  const savedItemsDiv = document.getElementById('saved-items');
  const totalEstimateElement = document.getElementById('total-estimate');

  // Check if the property is already saved
  const existingProperty = savedProperties.find(item => item.name === propertyName);

  if (!existingProperty) {
      savedProperties.push({name: propertyName, price: price});
      localStorage.setItem('savedProperties', JSON.stringify(savedProperties));
      updateSavedDisplay();

      const notificationContainer = document.getElementById('notification-container');
      notificationContainer.style.display = 'block';

      setTimeout(function () {
          notificationContainer.style.display = 'none';
      }, 3000);
  } else {
      alert("Property already saved!");
  }
}

function updateSavedDisplay() {
  const savedContainer = document.getElementById("saved-items");
  const totalEstimateEl = document.getElementById("total-estimate");
  savedContainer.innerHTML = "";

  let totalEstimate = 0;

  savedProperties.forEach((item) => {
      totalEstimate += item.price;

      const savedItem = document.createElement("div");
      savedItem.classList.add("saved-item");

      const propertyInfo = document.createElement("span");
      propertyInfo.innerHTML = `${item.name} - ₹${item.price.toLocaleString()}`;
      savedItem.appendChild(propertyInfo);

      const removeButton = document.createElement("button");
      removeButton.classList.add("remove-item-btn");
      removeButton.textContent = "Remove";
      removeButton.onclick = function () {
          removeFromSaved(item.name);
      };
      savedItem.appendChild(removeButton);

      savedContainer.appendChild(savedItem);
  });

  totalEstimateEl.textContent = `Estimated Total: ₹${totalEstimate.toLocaleString()}`;
}

function removeFromSaved(name) {
  savedProperties = savedProperties.filter(item => item.name !== name);
  localStorage.setItem('savedProperties', JSON.stringify(savedProperties));
  updateSavedDisplay();
}

function checkout() {
  const savedItemsContainer = document.getElementById('saved-items');
  if (savedItemsContainer.children.length === 0) {
      alert("Your saved list is empty. Please add properties to your list before proceeding.");
  } else {
      window.location.href = 'payment.html';
  }
}