function square() {
  let square = document.getElementById("square");
  square.style.width = "200px";
  square.style.height = "200px";
  square.style.backgroundColor = "blue";
  square.style.color = "white";
  square.style.textAlign = "center";
  square.style.lineHeight = "200px";
  square.innerHTML = "Carré";
  square.style.marginBottom = "20px";
}

square();

function changeColor() {
  let square = document.getElementById("square");
  square.style.backgroundColor = "red";
  square.innerHTML = "Couleur changée";
}

document.getElementById("changeColor").addEventListener("click", changeColor);

function resetSquare() {
  let square = document.getElementById("square");
  square.style.backgroundColor = "blue";
  square.innerHTML = "Carré";
}

document.getElementById("resetSquare").addEventListener("click", resetSquare);

document.getElementById("run").addEventListener("click", () => {
  const code = document.getElementById("code").value;
  const resultat = document.getElementById("resultat");

  try {
    const logs = [];
    const consoleTest = {
      log: (...valeurs) => logs.push(valeurs.join(" ")),
    };

    new Function("console", code)(consoleTest);
    resultat.textContent = logs.join("\n") || "Code exécuté sans message.";
  } catch (erreur) {
    resultat.textContent = "Erreur : " + erreur.message;
  }
});
