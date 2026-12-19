// agenda.js — page contact : l'agenda de réservation Google n'est chargé
// qu'après un clic sur « Afficher l'agenda ». Avant ce clic, la page ne
// contient aucune iframe Google et aucun cookie Google n'est déposé.
// L'adresse de l'agenda est lue dans l'attribut data-agenda-src du cadre.
(function () {
  "use strict";
  var cadre = document.getElementById("agenda-reservation");
  var bouton = document.getElementById("agenda-afficher");
  if (!cadre || !bouton) return;

  bouton.addEventListener("click", function () {
    var src = cadre.getAttribute("data-agenda-src");
    if (!src) return;
    var iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = "Agenda de réservation IATom Agency (Google Agenda)";
    iframe.width = "100%";
    iframe.height = "600";
    iframe.style.border = "0";
    iframe.setAttribute("frameborder", "0");
    while (cadre.firstChild) cadre.removeChild(cadre.firstChild);
    cadre.classList.remove("iat-booking-frame--attente");
    cadre.appendChild(iframe);
    // Le bouton a disparu : on place le focus sur l'agenda pour que la
    // navigation au clavier reprenne au bon endroit.
    iframe.focus();
  });
})();
