/* Academics page: render program cards with live search. */
(function () {
  "use strict";

  var programs = [
    { name: "BSc Computer Science", faculty: "Science & Engineering", level: "Undergraduate", years: "4 years", desc: "Software engineering, AI and data science with a paid internship year." },
    { name: "BSc Biology", faculty: "Science & Engineering", level: "Undergraduate", years: "4 years", desc: "Field research in the Green Mountains plus modern wet-lab training." },
    { name: "BEng Mechanical Engineering", faculty: "Science & Engineering", level: "Undergraduate", years: "4 years", desc: "Design, robotics and sustainable manufacturing in our maker space." },
    { name: "BBA Business Administration", faculty: "Business & Economics", level: "Undergraduate", years: "4 years", desc: "Case-based learning with internships at 200+ partner companies." },
    { name: "BSc Economics", faculty: "Business & Economics", level: "Undergraduate", years: "3 years", desc: "Data-driven economics with a focus on policy and sustainability." },
    { name: "MBA", faculty: "Business & Economics", level: "Graduate", years: "18 months", desc: "Leadership program with a student-run venture fund." },
    { name: "BA Graphic Design", faculty: "Arts & Humanities", level: "Undergraduate", years: "4 years", desc: "Studio-based design taught by practising artists and art directors." },
    { name: "BA Journalism", faculty: "Arts & Humanities", level: "Undergraduate", years: "4 years", desc: "Report from a live newsroom and publish in the city paper." },
    { name: "MA Education", faculty: "Arts & Humanities", level: "Graduate", years: "2 years", desc: "Teacher training with placements in 40 partner schools." },
    { name: "BSc Nursing", faculty: "Health Sciences", level: "Undergraduate", years: "4 years", desc: "Clinical placements from year one at Northfield Teaching Hospital." },
    { name: "MPH Public Health", faculty: "Health Sciences", level: "Graduate", years: "2 years", desc: "Community health research and policy practice." },
    { name: "LLB Law", faculty: "Law & Social Sciences", level: "Undergraduate", years: "3 years", desc: "Moot court, legal clinics and a semester in Washington D.C." },
    { name: "BSc Psychology", faculty: "Law & Social Sciences", level: "Undergraduate", years: "4 years", desc: "Research labs in cognition, development and wellbeing." },
    { name: "MSc Environmental Policy", faculty: "Law & Social Sciences", level: "Graduate", years: "2 years", desc: "Climate policy grounded in fieldwork and data analysis." }
  ];

  var grid = document.getElementById("programGrid");
  var search = document.getElementById("programSearch");
  var empty = document.getElementById("programEmpty");
  var count = document.getElementById("programCount");
  if (!grid) return;

  function render(list) {
    grid.innerHTML = "";
    list.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "card card-plain";
      var meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = p.faculty + " · " + p.level + " · " + p.years;
      var h = document.createElement("h3");
      h.textContent = p.name;
      var d = document.createElement("p");
      d.textContent = p.desc;
      card.appendChild(meta);
      card.appendChild(h);
      card.appendChild(d);
      grid.appendChild(card);
    });
    if (count) count.textContent = list.length + " of " + programs.length + " programs";
    if (empty) empty.hidden = list.length > 0;
  }

  if (search) {
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var list = programs.filter(function (p) {
        return (p.name + " " + p.faculty + " " + p.level).toLowerCase().indexOf(q) !== -1;
      });
      render(list);
    });
  }
  render(programs);
})();