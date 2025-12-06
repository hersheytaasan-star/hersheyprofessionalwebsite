const toggleBtn = document.getElementById("darkModeToggle");

toggleBtn.onclick = function() {

  if (document.body.classList.contains("dark")) {
    document.body.classList.remove("dark");
    toggleBtn.textContent = "Dark Mode";
  } else {
    document.body.classList.add("dark");
    toggleBtn.textContent = "Light Mode";
  }
};

