const hiddenFlag = "GCS{hidden_flag_found}";
const secretPath = "secret.html";

console.log("Welcome to Acme Security Consulting.");
console.log("If you are looking for the hidden content, inspect the page source or hidden files.");
console.debug("Hidden flag data is stored in a variable on this site.", hiddenFlag, secretPath);

document.getElementById("hintButton")?.addEventListener("click", () => {
  alert("Hint: inspect the page source, the JavaScript console, or look for hidden files.");
});
