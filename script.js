function afficherPage(id) {
    document.querySelector(".accueil").style.display = "none";
    document.querySelector(".menu").style.display = "none";

    document.getElementById("pageCours").style.display = "none";
    document.getElementById("pageExercices").style.display = "none";
    document.getElementById("pageCorrections").style.display = "none";
    document.getElementById("pageBac").style.display = "none";

    document.getElementById(id).style.display = "block";
}

function commencer() {
    alert("Bienvenue dans CIAM Tle SE ! Ton espace de mathématiques est prêt.");
}

function ouvrirCours() {
    afficherPage("pageCours");
}

function ouvrirExercices() {
    afficherPage("pageExercices");
}

function ouvrirCorrections() {
    afficherPage("pageCorrections");
}

function ouvrirBac() {
    afficherPage("pageBac");
}

function retourAccueil() {
    document.getElementById("pageCours").style.display = "none";
    document.getElementById("pageExercices").style.display = "none";
    document.getElementById("pageCorrections").style.display = "none";
    document.getElementById("pageBac").style.display = "none";

    document.querySelector(".accueil").style.display = "block";
    document.querySelector(".menu").style.display = "grid";
}
