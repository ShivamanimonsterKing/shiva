const students = [
  { name: "Harini 👩‍🎓", img: "harini.jpg", fees: 25000 },
  { name: "Shivamani 👨‍🎓", img: "shivamani.jpg", fees: 30000 },
  { name: "Hani 👨", img: "hani.jpg", fees: 28000 },
  { name: "shiva 😀", img: "shiva.jpg", fees: 27000 }
];
const courses = ["Computer science engineering 💻", "Mechanical engineering ⚙️", "Architecture 🏛️", "Civil engineering 🏗️", "Environmental engineering 🌱"];
const announcements = [
  "Exam starts next Monday 📅",
  "Annual Fest this Friday 🎉",
  "Library will be closed on Sunday 📚",
  "New courses available for registration 📝",
  "Sports meet scheduled for next month 🏅",
  "Scholarship applications open until 15th Sept 🎓",
  "Guest lecture by Dr. Rao on 10th Sept 🗣️",
  "Campus Wi-Fi upgrade completed 🚀"
];

function renderStudents() {
  const list = document.getElementById("studentList");
  const searchValue = document.getElementById("searchStudent").value.toLowerCase();
  list.innerHTML = "";
  students
    .filter(s => s.name.toLowerCase().includes(searchValue))
    .forEach((s, i) => {
      const li = document.createElement("li");
      li.style.cursor = "pointer";
      const img = document.createElement("img");
      img.src = s.img;
      img.alt = s.name;
      img.style.width = "32px";
      img.style.height = "32px";
      img.style.borderRadius = "50%";
      img.style.marginRight = "8px";
      li.appendChild(img);
      li.appendChild(document.createTextNode(s.name));

      // Show student details on click
      li.onclick = () => {
        const profileBoard = document.getElementById("profileBoard");
        profileBoard.innerHTML = `
          <p><strong>Name:</strong> ${s.name}</p>
          <p><strong>Course:</strong> ${courses[i % courses.length]}</p>
          <p><strong>Fees:</strong> ₹${s.fees}</p>
          <p><strong>Email:</strong> ${s.name.split(" ")[0].toLowerCase()}@purdue.edu</p>
          <img src="${s.img}" alt="${s.name}" style="width:64px;height:64px;border-radius:50%;margin-top:8px;">
        `;
        window.location.hash = "#profile";
      };

      // Update button
      const updateBtn = document.createElement("button");
      updateBtn.textContent = "Update";
      updateBtn.style.marginLeft = "12px";
      updateBtn.style.background = "#4da6ff";
      updateBtn.style.color = "#fff";
      updateBtn.style.border = "none";
      updateBtn.style.borderRadius = "6px";
      updateBtn.style.padding = "4px 10px";
      updateBtn.style.cursor = "pointer";
      updateBtn.onclick = (e) => {
        e.stopPropagation();
        updateStudent(i);
      };
      li.appendChild(updateBtn);

      // Remove button
      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.style.marginLeft = "8px";
      removeBtn.style.background = "#ff4d4d";
      removeBtn.style.color = "#fff";
      removeBtn.style.border = "none";
      removeBtn.style.borderRadius = "6px";
      removeBtn.style.padding = "4px 10px";
      removeBtn.style.cursor = "pointer";
      removeBtn.onclick = (e) => {
        e.stopPropagation();
        removeStudent(i);
      };
      li.appendChild(removeBtn);

      list.appendChild(li);
    });
}

function renderCourses() {
  const list = document.getElementById("courseList");
  list.innerHTML = "";
  courses.forEach(c => {
    const li = document.createElement("li");
    li.textContent = c;
    list.appendChild(li);
  });
}

function renderAnnouncements() {
  const board = document.getElementById("announcementBoard");
  board.innerHTML = "";
  announcements.forEach(a => {
    const p = document.createElement("p");
    p.textContent = a;
    board.appendChild(p);
  });
}

function addStudent() {
  const name = prompt("Enter student name:");
  const img = prompt("Enter image file name (e.g., student.jpg):");
  if (name && img) {
    students.push({ name: name + " 👨‍🎓", img });
    renderStudents();
  }
}

function removeStudent(index) {
  if (confirm("Remove this student?")) {
    students.splice(index, 1);
    renderStudents();
  }
}

// Add this function below removeStudent
function updateStudent(index) {
  const name = prompt("Update student name:", students[index].name.replace(/ 👩‍🎓| 👨‍🎓| 👨| 😀/g, ""));
  const img = prompt("Update image file name (e.g., student.jpg):", students[index].img);
  if (name && img) {
    students[index].name = name + " 👨‍🎓";
    students[index].img = img;
    renderStudents();
  }
}

function renderFees() {
  const list = document.getElementById("feesList");
  list.innerHTML = "";
  students.forEach((s, i) => {
    const li = document.createElement("li");
    li.style.display = "flex";
    li.style.alignItems = "center";
    li.style.marginBottom = "12px";

    const img = document.createElement("img");
    img.src = s.img;
    img.alt = s.name;
    img.style.width = "32px";
    img.style.height = "32px";
    img.style.borderRadius = "50%";
    img.style.marginRight = "8px";
    li.appendChild(img);

    const nameSpan = document.createElement("span");
    nameSpan.textContent = s.name + " - Fees: ₹" + s.fees;
    li.appendChild(nameSpan);

    const updateBtn = document.createElement("button");
    updateBtn.textContent = "Update Fees";
    updateBtn.style.marginLeft = "12px";
    updateBtn.style.background = "#4da6ff";
    updateBtn.style.color = "#fff";
    updateBtn.style.border = "none";
    updateBtn.style.borderRadius = "6px";
    updateBtn.style.padding = "4px 10px";
    updateBtn.style.cursor = "pointer";
    updateBtn.onclick = () => {
      const newFees = prompt("Enter new fees for " + s.name, s.fees);
      if (newFees && !isNaN(newFees)) {
        students[i].fees = Number(newFees);
        renderFees();
      }
    };
    li.appendChild(updateBtn);

    list.appendChild(li);
  });
}

document.getElementById("searchStudent").addEventListener("input", renderStudents);

renderStudents();
renderCourses();
renderAnnouncements();
renderFees();