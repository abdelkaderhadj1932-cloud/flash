

 


//variable 
let CartImages = JSON.parse(localStorage.getItem("CartImages")) || [];


//variable DOM

let filmsList = document.getElementById("images-conteneur");
let barRecherche = document.getElementById("bare-de-Recherche");
let buttonRecherche = document.querySelector(".button-Recherche");
let Album1 = document.querySelector(".album1");
let Album2 = document.querySelector(".album2");
let Album3 = document.querySelector(".album3");
let Album4 = document.querySelector(".album4");
let Album5 = document.querySelector(".album5");
let buttonsChoisir;  








function Rechercher(mot, array) {

    let array1 = [];

    array.forEach((film) => {

        if (
            film.id == mot ||
            film.title == mot ||
            film.year == mot ||
            film.starring == mot ||
            film.rating==mot ||
            film.category==mot
        ) {
            array1.push(film);
        }
    });

    addImagesToHtml(array1, filmsList);
}












function addImagesToHtml(array,filmsList) {

    let HtmlElements = "";
    let albumName = "";

    array.forEach((Film) => {
       

            HtmlElements += `
                <div class="image"> 
                    <img src="${Film.src}" class="Album-images" loading="lazy">
                    
                    <div class="image-information">
                        <p class="image-Nom">${Film.title}</p>
                    </div>
                             
                    <div class="button-choisir-conteneur">
                        <button class="album-voir" data-id="${Film.id}" data-id="${Film.id}">Watch movie</button>
                    </div>     
                </div>
            `;

           
       
    });

    filmsList.innerHTML = HtmlElements;
}

















buttonRecherche.addEventListener("click", function() {
  Rechercher(barRecherche.value,Films);
});




Album1.addEventListener("click", function() {
    let albumNom = Album1.textContent;
    Rechercher(albumNom,Films);
});

Album2.addEventListener("click", function() {
    let albumNom = Album2.textContent;
    Rechercher(albumNom,Films);
});

Album3.addEventListener("click", function() {
    let albumNom = Album3.textContent;
    Rechercher(albumNom,Films);
});

Album4.addEventListener("click", function() {
    let albumNom = Album4.textContent;
    Rechercher(albumNom,Films);
});

Album5.addEventListener("click", function() {
    let albumNom = Album5.textContent;
    Rechercher(albumNom,Films);
});



document.addEventListener("click", function (e) {
    if (e.target.classList.contains("album-voir")) {
        
        let id = e.target.getAttribute("data-id");

        localStorage.setItem("selectedFilm", id);

        window.location.href = "movie.html";
    }
});