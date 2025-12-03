// EXO créer une liste à chaque fois que l'on clique sur le bouton ajouter.

// On commence par récupérer les éléments importants pour les ranger dans des variables.

const addBtn = document.getElementById("addBtn");

const list = document.getElementById("list");

const input = document.getElementById("itemInput");


// Créer une fonction qui ajoute dans le DOM une li à chaque fois que quelqu'un clic sur ajouter 

function addItem() {
 
    const allList = list.querySelectorAll("li");
    const nmbr = allList.length + 1;
    if (input.value.trim() === "") return;

    // Vérification des doublons ici
    for (let i = 0; i < allList.length; i++) {
        if (allList[i].childNodes[1].nodeValue.trim() === input.value.trim()) {
            alert("cette liste existe deja");
            return;
        }
    }
console.log(allList.length, input.value.trim());
    // Création du li et du bouton après la vérification
    const li = document.createElement("li");
    const span = document.createElement("span"); 
    span.textContent = nmbr + " - ";
    li.appendChild(span);
   li.appendChild(document.createTextNode(input.value));
    const delBtn = document.createElement("button");
    delBtn.textContent = "Supprimer";
    li.appendChild(delBtn);
    list.appendChild(li);
    
    delBtn.addEventListener("click", () => li.remove());
    input.value = "";


};

addBtn.addEventListener("click", addItem); 

