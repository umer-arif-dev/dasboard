const teachersBtn = document.getElementById("teachersTab");
const resultsBtn = document.getElementById("resultsTab");
const content = document.getElementById("content");

teachersBtn.addEventListener("click", () => {
  fetch("teachers.json")
    .then((res) => res.json())
    .then((data) => {
      content.innerHTML = "<h2>Teachers</h2>";
      data.forEach((t) => {
        content.innerHTML += `
          <div class="card">
            <h3>${t.name}</h3>
            <p><b>Qualification:</b> ${t.qualification}</p>
            <h4>Lectures:</h4>
            <ul>
              ${t.lectures
                .map((l) => `<li>${l.subject} - ${l.time}</li>`)
                .join("")}
            </ul>
          </div>
        `;
      });
    });
});

resultsBtn.addEventListener("click", () => {
  fetch("results.json")
    .then((res) => res.json())
    .then((data) => {
      content.innerHTML = "<h2>Results</h2>";
      data.forEach((r) => {
        content.innerHTML += `
            <div class="card">
              <h3>${r.subject}</h3>
              <p><b>Marks:</b> ${r.marks}</p>
              <p><b>Grade:</b> ${r.grade}</p>
            </div>
          `;
      });
    });
});

const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");

hamburger.addEventListener("click", () => {
  sidebar.classList.toggle("show");
});
