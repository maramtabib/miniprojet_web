
let count = 0;

function ajouterPanier(nomProduit) {
    count++; // نزيدو 1
    document.getElementById("compteur-panier").innerText = count; 
    alert("Le produit '" + nomProduit + "' a été ajouté au panier !");
}


function validerInscription() {
    let nom = document.getElementById("nom").value.trim();
    let email = document.getElementById("email").value.trim();
    let mdp = document.getElementById("mdp").value;
    let erreur = document.getElementById("message-erreur");

    if (nom === "" || email === "" || mdp === "") {
        erreur.innerText = "Erreur : Tous les champs sont obligatoires !";
        return false;
    }

    if (mdp.length < 6) {
        erreur.innerText = "Erreur : Le mot de passe doit contenir au moins 6 caractères.";
        return false;
    }

    alert("Inscription réussie ! Bienvenue " + nom);
    return true;
}


function validerConnexion() {
    let email = document.getElementById("login-email").value.trim();
    let mdp = document.getElementById("login-mdp").value;
    let erreur = document.getElementById("login-erreur");

    if (email === "" || mdp === "") {
        erreur.innerText = "Veuillez remplir votre email et mot de passe.";
        return false;
    }

    alert("Connexion réussie !");
    window.location.href = "index.html"; 
    return false;
}
