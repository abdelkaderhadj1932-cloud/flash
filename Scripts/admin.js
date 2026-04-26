// ─────────────────────────────────────────────
//  admin.js  –  Add / Edit / Delete films
//  الحفظ يتم في localStorage بدل PHP
// ─────────────────────────────────────────────

const STORAGE_KEY = "filmsData";
let localFilms = [];

function loadFilms(cb) {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      localFilms = JSON.parse(saved);
      cb();
      return;
    } catch (e) {}
  }
  fetch("Data/films.json")
    .then(r => r.json())
    .then(data => {
      localFilms = data.films || [];
      cb();
    })
    .catch(() => {
      localFilms = [];
      cb();
    });
}

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(localFilms));
}

loadFilms(() => {
  renderTable();
});

function nextId() {
  if (localFilms.length === 0) return 1;
  return Math.max(...localFilms.map(f => f.id)) + 1;
}

function categoryBadge(cat) {
  const c = (cat || "").toLowerCase();
  if (c === "action")  return '<span class="badge badge-action">Action</span>';
  if (c === "war")     return '<span class="badge badge-war">War</span>';
  if (c === "comedy")  return '<span class="badge badge-comedy">Comedy</span>';
  if (c === "drama")   return '<span class="badge badge-drama">Drama</span>';
  return '<span class="badge badge-other">' + (cat || "Other") + '</span>';
}

function showToast(msg, type = "success") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className = "toast " + type;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.className = "toast"; }, 3000);
}

function renderTable() {
  const q = (document.getElementById("table-search").value || "").toLowerCase();
  const tbody = document.getElementById("film-tbody");
  const empty = document.getElementById("empty-state");
  const count = document.getElementById("film-count");

  const filtered = localFilms.filter(f =>
    (f.title   || "").toLowerCase().includes(q) ||
    (f.starring|| "").toLowerCase().includes(q) ||
    (f.category|| "").toLowerCase().includes(q) ||
    String(f.year || "").includes(q)
  );

  count.textContent = localFilms.length;

  if (filtered.length === 0) {
    tbody.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  tbody.innerHTML = filtered.map(f =>
    '<tr>' +
    '<td class="td-poster">' +
    (f.src ? '<img src="' + f.src + '" alt="' + f.title + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' : '') +
    '<div class="no-img"' + (f.src ? ' style="display:none"' : '') + '>🎬</div>' +
    '</td>' +
    '<td><strong>' + (f.title || "—") + '</strong></td>' +
    '<td style="color:rgba(255,255,255,0.5)">' + (f.year || "—") + '</td>' +
    '<td style="color:rgba(255,255,255,0.7)">' + (f.starring || "—") + '</td>' +
    '<td>' + categoryBadge(f.category) + '</td>' +
    '<td><span class="rating-star">★</span> ' + (f.rating ?? "—") + '</td>' +
    '<td><div class="row-actions">' +
    '<button class="btn-edit" onclick="editFilm(' + f.id + ')">✏️ Edit</button>' +
    '<button class="btn-delete" onclick="deleteFilm(' + f.id + ')">🗑 Delete</button>' +
    '</div></td>' +
    '</tr>'
  ).join("");
}

function resetForm() {
  document.getElementById("edit-id").value = "";
  document.getElementById("f-title").value    = "";
  document.getElementById("f-year").value     = "";
  document.getElementById("f-starring").value = "";
  document.getElementById("f-rating").value   = "";
  document.getElementById("f-category").value = "";
  document.getElementById("f-src").value      = "";
  document.getElementById("form-title").textContent = "Add New Film";
  document.getElementById("btn-save").textContent = "💾 Save Film";
}

function saveFilm() {
  const title    = document.getElementById("f-title").value.trim();
  const year     = parseInt(document.getElementById("f-year").value);
  const starring = document.getElementById("f-starring").value.trim();
  const rating   = parseFloat(document.getElementById("f-rating").value);
  const category = document.getElementById("f-category").value;
  const src      = document.getElementById("f-src").value.trim();
  const editId   = document.getElementById("edit-id").value;

  if (!title)               return showToast("⚠️ Title is required.", "error");
  if (!year || year < 1888) return showToast("⚠️ Enter a valid year (≥ 1888).", "error");
  if (!starring)            return showToast("⚠️ Starring field is required.", "error");
  if (isNaN(rating) || rating < 0 || rating > 10)
                            return showToast("⚠️ Rating must be between 0 and 10.", "error");
  if (!category)            return showToast("⚠️ Please choose a category.", "error");

  if (editId) {
    const idx = localFilms.findIndex(f => f.id === parseInt(editId));
    if (idx !== -1) {
      localFilms[idx] = { id: parseInt(editId), title, year, starring, rating, category, src };
    }
    saveToStorage();
    showToast('✅ "' + title + '" updated successfully!');
  } else {
    const newFilm = { id: nextId(), title, year, starring, rating, category, src };
    localFilms.push(newFilm);
    saveToStorage();
    showToast('✅ "' + title + '" added successfully!');
  }

  resetForm();
  renderTable();
}

function editFilm(id) {
  const film = localFilms.find(f => f.id === id);
  if (!film) return;

  document.getElementById("edit-id").value       = film.id;
  document.getElementById("f-title").value        = film.title    || "";
  document.getElementById("f-year").value         = film.year     || "";
  document.getElementById("f-starring").value     = film.starring || "";
  document.getElementById("f-rating").value       = film.rating   ?? "";
  document.getElementById("f-category").value     = film.category || "";
  document.getElementById("f-src").value          = film.src      || "";

  document.getElementById("form-title").textContent = "Edit Film";
  document.getElementById("btn-save").textContent   = "💾 Update Film";

  document.querySelector(".form-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteFilm(id) {
  const film = localFilms.find(f => f.id === id);
  if (!film) return;
  if (!confirm('Delete "' + film.title + '"? This cannot be undone.')) return;

  localFilms = localFilms.filter(f => f.id !== id);
  saveToStorage();

  if (document.getElementById("edit-id").value === String(id)) resetForm();

  showToast('🗑 "' + film.title + '" deleted.', "success");
  renderTable();
}