document.addEventListener("DOMContentLoaded", () => {
  const chantForm = document.getElementById("chantForm");
  const chantInput = document.getElementById("chantInput");
  const chantList = document.getElementById("chantList");

  // Load saved chants from local storage
  const savedChants = JSON.parse(localStorage.getItem("chants")) || [];
  savedChants.forEach(addChantToList);


  chantForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const chant = chantInput.value.trim();
    if (chant === "") return;

    addChantToList(chant);

    // Save to local storage
    savedChants.push(chant);
    localStorage.setItem("chants", JSON.stringify(savedChants));

    chantInput.value = "";
  });

  function addChantToList(chant) {
    const li = document.createElement("li");
    li.textContent = chant;
    chantList.appendChild(li);
  }
});
