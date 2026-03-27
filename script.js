let notes = JSON.parse(localStorage.getItem("notes")) || [];
let currentFilter = "all";

// SAVE
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// RENDER
function renderNotes() {
  const list = document.getElementById("noteList");
  list.innerHTML = "";

  let filtered = notes.filter(note => {
    if (currentFilter !== "all") return note.category === currentFilter;
    return true;
  });

  if (filtered.length === 0) {
    list.innerHTML = "<p class='empty'>No notes yet 🚀</p>";
    return;
  }

  filtered.forEach((note, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = `[${note.category}] ${note.text}`;
    li.appendChild(span);

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.onclick = () => editNote(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.onclick = () => {
      li.style.opacity = "0";
      li.style.transform = "translateX(50px)";
      setTimeout(() => {
        notes.splice(index, 1);
        saveNotes();
        renderNotes();
      }, 200);
    };

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(actions);
    list.appendChild(li);
  });

  const counter = document.getElementById("noteCounter");
  const total = notes.length;
  counter.textContent = `${total} notes`;
}

// ADD NOTE
function addNote() {
  const input = document.getElementById("noteInput");
  let text = input.value.trim();
  if (!text) return;

  let category = prompt("Category? (work/personal)", "work");
  category = category || "work";

  notes.push({ text, category });
  saveNotes();
  renderNotes();

  input.value = "";
  input.focus();
}

// EDIT NOTE
function editNote(index) {
  const newText = prompt("Edit note:", notes[index].text);
  if (newText !== null) {
    notes[index].text = newText;
    saveNotes();
    renderNotes();
  }
}

// FILTER NOTES
function filterNotes(type, event) {
  currentFilter = type;

  document.querySelectorAll(".filters button")
    .forEach(btn => btn.classList.remove("active"));

  event.target.classList.add("active");

  renderNotes();
}

// ENTER KEY
document.getElementById("noteInput")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") addNote();
});

// DARK MODE
const toggle = document.getElementById("themeToggle");
toggle.onclick = () => {
  document.body.classList.toggle("light");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
};

(function() {
  const saved = localStorage.getItem("theme");
  if (saved === "light") document.body.classList.add("light");
})();

// INIT
document.querySelector(".filters button").classList.add("active");
renderNotes();