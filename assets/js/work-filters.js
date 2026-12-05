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
  var publicationCount = publications.querySelectorAll(".publication-entry").length;

  function countLabel(count, singular) {
    return count + " " + singular + (count === 1 ? "" : "s");
  }

  function applyFilter(filter) {
    var visibleProjects = 0;

    entries.forEach(function (entry) {
      var visible = filter === "all" || entry.types.indexOf(filter) !== -1;
      entry.element.hidden = !visible;
      if (visible) {
        visibleProjects += 1;
      }
    });

    publications.hidden = filter !== "all" && filter !== "publications";
    projects.hidden = visibleProjects === 0;
    buttons.forEach(function (button) {
      var selected = button.dataset.filter === filter;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    if (filter === "all") {
      status.textContent = countLabel(publicationCount, "publication") +
        " and " + countLabel(visibleProjects, "project");
    } else if (filter === "publications") {
      status.textContent = countLabel(publicationCount, "publication");
    } else {
      status.textContent = countLabel(visibleProjects, "project");
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.dataset.filter);
    });
  });

  applyFilter("all");
  controls.hidden = false;
})();
