document.querySelectorAll("form input").forEach(function(e){var t=document.createElement("label");t.classList.add("field-label");var l=e.id;t.setAttribute("for",l),e.placeholder=t.textContent=e.name[0].toUpperCase()+e.name.slice(1),e.parentElement.prepend(t)});
//# sourceMappingURL=index.d7ce06cb.js.map
