(function () {
  "use strict";

  var controls = document.getElementById("portfolio-filters");
  var publications = document.getElementById("publications");
  var projects = document.getElementById("selected-projects");
  var status = document.getElementById("portfolio-filter-status");

  if (!controls || !publications || !projects || !status) {
    return;
  }

  var buttons = Array.from(controls.querySelectorAll("[data-filter]"));
  var entries = Array.from(projects.querySelectorAll("[data-work-types]")).map(function (heading) {
    return {
      element: heading.closest(".col-md-6.col-lg-4"),
      types: heading.dataset.workTypes.split(/\s+/)
    };
  });
  var publicationEntries = Array.from(publications.querySelectorAll(".publication-entry"));

  function countLabel(count, singular) {
    return count + " " + singular + (count === 1 ? "" : "s");
  }

  function applyFilter(filter) {
    var visibleProjects = 0;
    var visiblePublications = 0;

    entries.forEach(function (entry) {
      var visible = filter === "all" || entry.types.indexOf(filter) !== -1;
      entry.element.hidden = !visible;
      if (visible) {
        visibleProjects += 1;
      }
    });

    publicationEntries.forEach(function (entry) {
      var types = (entry.dataset.workTypes || "").split(/\s+/);
      var visible = filter === "all" || filter === "publications" || types.indexOf(filter) !== -1;
      entry.hidden = !visible;
      if (visible) {
        visiblePublications += 1;
      }
    });

    publications.hidden = visiblePublications === 0;
    projects.hidden = visibleProjects === 0;
    buttons.forEach(function (button) {
      var selected = button.dataset.filter === filter;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    var counts = [];
    if (visiblePublications > 0) {
      counts.push(countLabel(visiblePublications, "publication"));
    }
    if (visibleProjects > 0) {
      counts.push(countLabel(visibleProjects, "project"));
    }
    status.textContent = counts.length ? counts.join(" and ") : "0 results";
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.dataset.filter);
    });
  });

  applyFilter("all");
  controls.hidden = false;
})();
