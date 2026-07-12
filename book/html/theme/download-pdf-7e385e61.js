(function () {
  function addPdfButton() {
    document
      .querySelectorAll("#menu-bar .right-buttons, #menu-bar-hover .right-buttons")
      .forEach(function (container) {
        var link = document.createElement("a");
        link.href = (window.path_to_root || "") + "zenai.pdf";
        link.className = "icon-button";
        link.title = "Scarica il libro in PDF";
        link.setAttribute("aria-label", "Scarica il libro in PDF");
        link.innerHTML = '<i class="fa fa-file-pdf-o"></i>';
        container.appendChild(link);
      });
  }

  document.addEventListener("DOMContentLoaded", addPdfButton);
})();
