const state = {
  isAdmin: false,
  currentPage: 1,
  itemsPerPage: 6,
  movieRatings: [
    { id: 1, user: "Lina", rating: 5 },
    { id: 2, user: "Omar", rating: 4 },
    { id: 3, user: "Sara", rating: 5 }
  ],
  comments: [
    { id: 1, user: "Ali", text: "Amazing world building and stunning visuals." },
    { id: 2, user: "Noor", text: "Neytiri is one of my favorite characters." }
  ],
  favorites: [],
  characters: [
    {
      id: 1,
      name: "Jake Sully",
      role: "hero",
      image: "jake.jpg",
      description: "A former Marine who joins the Avatar Program and becomes central to Pandora's fate.",
      ratings: [5, 4, 5]
    },
    {
      id: 2,
      name: "Neytiri",
      role: "hero",
      image: "neytiri.jpg",
      description: "A fierce Na'vi warrior who teaches Jake the culture and spirit of Pandora.",
      ratings: [5, 5, 4]
    },
    {
      id: 3,
      name: "Grace Augustine",
      role: "scientist",
      image: "grace.jpg",
      description: "The head of the Avatar Program and a scientist deeply connected to Pandora.",
      ratings: [4, 4, 5]
    },
    {
      id: 4,
      name: "Miles Quaritch",
      role: "villain",
      image: "quaritch.jpg",
      description: "The commander of the RDA security forces and one of the main antagonists.",
      ratings: [3, 4, 2]
    },
    {
      id: 5,
      name: "Trudy Chacon",
      role: "pilot",
      image: "trudy.jpg",
      description: "A combat pilot who ultimately sides against brutality on Pandora.",
      ratings: [4, 4, 5]
    },
    {
      id: 6,
      name: "Norm Spellman",
      role: "scientist",
      image: "norm.jpg",
      description: "A scientist and avatar operator who supports Jake and the Na'vi.",
      ratings: [4, 3, 4]
    },
    {
      id: 7,
      name: "Mo'at",
      role: "leader",
      image: "moat.jpg",
      description: "Spiritual leader of the Omaticaya and mother of Neytiri.",
      ratings: [5, 4, 4]
    },
    {
      id: 8,
      name: "Eytukan",
      role: "leader",
      image: "eytukan.jpg",
      description: "The clan chief of the Omaticaya and father of Neytiri.",
      ratings: [4, 4, 4]
    },
    {
      id: 9,
      name: "Tsu'tey",
      role: "leader",
      image: "tsutey.jpg",
      description: "A powerful Omaticaya warrior and heir to leadership.",
      ratings: [5, 4, 5]
    },
    {
      id: 10,
      name: "Parker Selfridge",
      role: "villain",
      image: "parker.jpg",
      description: "The corporate administrator behind the mining operation on Pandora.",
      ratings: [3, 3, 2]
    }
  ]
};

const charactersContainer = document.getElementById("charactersContainer");
const pagination = document.getElementById("pagination");
const favoritesContainer = document.getElementById("favoritesContainer");
const commentsList = document.getElementById("commentsList");
const adminCharactersTable = document.getElementById("adminCharactersTable");

const searchInput = document.getElementById("searchInput");
const roleFilter = document.getElementById("roleFilter");
const loginToggle = document.getElementById("loginToggle");
const adminStatus = document.getElementById("adminStatus");
const themeToggle = document.getElementById("themeToggle");

const characterForm = document.getElementById("characterForm");
const resetFormBtn = document.getElementById("resetFormBtn");

const ratingForm = document.getElementById("ratingForm");
const commentForm = document.getElementById("commentForm");

function average(arr) {
  if (!arr.length) return "0.0";
  return (arr.reduce((sum, num) => sum + num, 0) / arr.length).toFixed(1);
}

function getHighest(arr) {
  if (!arr.length) return 0;
  return Math.max(...arr);
}

function getFilteredCharacters() {
  const searchValue = searchInput.value.toLowerCase().trim();
  const selectedRole = roleFilter.value;

  return state.characters.filter((char) => {
    const matchSearch = char.name.toLowerCase().includes(searchValue);
    const matchRole = selectedRole === "all" ? true : char.role === selectedRole;
    return matchSearch && matchRole;
  });
}

function paginateItems(items) {
  const start = (state.currentPage - 1) * state.itemsPerPage;
  const end = start + state.itemsPerPage;
  return items.slice(start, end);
}

function renderCharacters() {
  const filtered = getFilteredCharacters();
  const paginated = paginateItems(filtered);

  if (!paginated.length) {
    charactersContainer.innerHTML = `<div class="empty-box">No characters found.</div>`;
    pagination.innerHTML = "";
    return;
  }

  charactersContainer.innerHTML = paginated.map((char) => {
    const avgRate = average(char.ratings);
    const highestRate = getHighest(char.ratings);
    const isFavorite = state.favorites.includes(char.id);

    return `
      <article class="character-card">
        <div class="character-image-wrap">
          <img src="${char.image}" alt="${char.name}" class="character-image" />
        </div>

        <div class="character-body">
          <div class="character-top">
            <div>
              <h3 class="character-name">${char.name}</h3>
              <span class="role-badge">${char.role}</span>
            </div>
          </div>

          <p>${char.description}</p>

          <div class="rating-stars">
            ${[1, 2, 3, 4, 5].map((num) => `
              <button class="star-btn" onclick="rateCharacter(${char.id}, ${num})" title="Rate ${num}">
                ⭐
              </button>
            `).join("")}
          </div>

          <div class="card-meta">
            <span>Average: ${avgRate}</span>
            <span>Highest: ${highestRate}</span>
          </div>

          <div class="card-actions">
            <button class="action-btn favorite ${isFavorite ? "active" : ""}" onclick="toggleFavorite(${char.id})">
              ${isFavorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  renderPagination(filtered.length);
}

function renderPagination(totalItems) {
  const totalPages = Math.ceil(totalItems / state.itemsPerPage);

  if (totalPages <= 1) {
    pagination.innerHTML = "";
    return;
  }

  let buttons = `
    <button class="page-btn" ${state.currentPage === 1 ? "disabled" : ""} onclick="changePage(${state.currentPage - 1})">
      Prev
    </button>
  `;

  for (let i = 1; i <= totalPages; i++) {
    buttons += `
      <button class="page-btn ${state.currentPage === i ? "active" : ""}" onclick="changePage(${i})">
        ${i}
      </button>
    `;
  }

  buttons += `
    <button class="page-btn" ${state.currentPage === totalPages ? "disabled" : ""} onclick="changePage(${state.currentPage + 1})">
      Next
    </button>
  `;

  pagination.innerHTML = buttons;
}

function changePage(page) {
  const filtered = getFilteredCharacters();
  const totalPages = Math.ceil(filtered.length / state.itemsPerPage);

  if (page < 1 || page > totalPages) return;

  state.currentPage = page;
  renderCharacters();
}

function rateCharacter(characterId, value) {
  const character = state.characters.find((c) => c.id === characterId);
  if (!character) return;

  character.ratings.push(value);
  updateDashboard();
  renderCharacters();
  renderFavorites();
}

function toggleFavorite(characterId) {
  const index = state.favorites.indexOf(characterId);

  if (index > -1) {
    state.favorites.splice(index, 1);
  } else {
    state.favorites.push(characterId);
  }

  renderCharacters();
  renderFavorites();
}

function renderFavorites() {
  const favoriteCharacters = state.characters.filter((c) => state.favorites.includes(c.id));

  if (!favoriteCharacters.length) {
    favoritesContainer.innerHTML = `<div class="empty-box">No favorite characters yet.</div>`;
    return;
  }

  favoritesContainer.innerHTML = favoriteCharacters.map((char) => `
    <article class="character-card">
      <div class="character-image-wrap">
        <img src="${char.image}" alt="${char.name}" class="character-image" />
      </div>

      <div class="character-body">
        <h3 class="character-name">${char.name}</h3>
        <p>${char.description}</p>
        <button class="action-btn favorite active" onclick="toggleFavorite(${char.id})">
          ❤️ Remove Favorite
        </button>
      </div>
    </article>
  `).join("");
}

function renderMovieRatings() {
  const allRatings = state.movieRatings.map((r) => r.rating);
  document.getElementById("averageRating").textContent = average(allRatings);
  document.getElementById("highestRating").textContent = getHighest(allRatings);
  document.getElementById("totalRatings").textContent = allRatings.length;
}

function renderComments() {
  if (!state.comments.length) {
    commentsList.innerHTML = `<div class="empty-box">No comments yet.</div>`;
    return;
  }

  commentsList.innerHTML = state.comments.map((comment) => `
    <div class="comment-item">
      <h4>${comment.user}</h4>
      <p>${comment.text}</p>
      <button onclick="deleteComment(${comment.id})">Delete My Comment</button>
    </div>
  `).join("");
}

function deleteComment(id) {
  state.comments = state.comments.filter((comment) => comment.id !== id);
  renderComments();
  updateDashboard();
}

function renderAdminTable() {
  adminCharactersTable.innerHTML = state.characters.map((char) => `
    <tr>
      <td>${char.name}</td>
      <td>${char.role}</td>
      <td>
        <div class="table-actions">
          <button class="edit-btn" onclick="editCharacter(${char.id})" ${!state.isAdmin ? "disabled" : ""}>
            Edit
          </button>
          <button class="delete-btn" onclick="deleteCharacter(${char.id})" ${!state.isAdmin ? "disabled" : ""}>
            Delete
          </button>
        </div>
      </td>
    </tr>
  `).join("");
}

function editCharacter(id) {
  if (!state.isAdmin) {
    alert("Only admin can edit characters.");
    return;
  }

  const char = state.characters.find((c) => c.id === id);
  if (!char) return;

  document.getElementById("characterId").value = char.id;
  document.getElementById("characterName").value = char.name;
  document.getElementById("characterRole").value = char.role;
  document.getElementById("characterDescription").value = char.description;
  document.getElementById("characterImage").value = char.image;
}

function deleteCharacter(id) {
  if (!state.isAdmin) {
    alert("Only admin can delete characters.");
    return;
  }

  state.characters = state.characters.filter((c) => c.id !== id);
  state.favorites = state.favorites.filter((fav) => fav !== id);
  renderAll();
}

function updateDashboard() {
  const totalCharacters = state.characters.length;
  const totalComments = state.comments.length;
  const allMovieRatings = state.movieRatings.map((r) => r.rating);
  const topMovieRating = getHighest(allMovieRatings);

  document.getElementById("charactersCount").textContent = totalCharacters;
  document.getElementById("commentsCount").textContent = totalComments;
  document.getElementById("topRatedValue").textContent = topMovieRating;

  document.getElementById("dashCharacters").textContent = totalCharacters;
  document.getElementById("dashComments").textContent = totalComments;
  document.getElementById("dashTopRated").textContent = topMovieRating;
}

function renderAdminStatus() {
  adminStatus.textContent = state.isAdmin ? "Admin Mode" : "User Mode";
  loginToggle.textContent = state.isAdmin ? "Logout Admin" : "Login as Admin";
}

function resetCharacterForm() {
  characterForm.reset();
  document.getElementById("characterId").value = "";
}

characterForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!state.isAdmin) {
    alert("Only admin can add or update characters.");
    return;
  }

  const id = document.getElementById("characterId").value;
  const name = document.getElementById("characterName").value.trim();
  const role = document.getElementById("characterRole").value;
  const description = document.getElementById("characterDescription").value.trim();
  const image = document.getElementById("characterImage").value.trim();

  if (!name || !role || !description || !image) {
    alert("Please fill all fields.");
    return;
  }

  if (id) {
    const existing = state.characters.find((c) => c.id == id);
    existing.name = name;
    existing.role = role;
    existing.description = description;
    existing.image = image;
  } else {
    state.characters.push({
      id: Date.now(),
      name,
      role,
      description,
      image,
      ratings: []
    });
  }

  resetCharacterForm();
  renderAll();
});

resetFormBtn.addEventListener("click", resetCharacterForm);

ratingForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const user = document.getElementById("movieRaterName").value.trim();
  const rating = Number(document.getElementById("movieRating").value);

  if (!user || !rating) {
    alert("Please enter your name and rating.");
    return;
  }

  state.movieRatings.push({
    id: Date.now(),
    user,
    rating
  });

  ratingForm.reset();
  renderMovieRatings();
  updateDashboard();
});

commentForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const user = document.getElementById("commentUser").value.trim();
  const text = document.getElementById("commentText").value.trim();

  if (!user || !text) {
    alert("Comment cannot be empty.");
    return;
  }

  state.comments.unshift({
    id: Date.now(),
    user,
    text
  });

  commentForm.reset();
  renderComments();
  updateDashboard();
});

searchInput.addEventListener("input", function () {
  state.currentPage = 1;
  renderCharacters();
});

roleFilter.addEventListener("change", function () {
  state.currentPage = 1;
  renderCharacters();
});

loginToggle.addEventListener("click", function () {
  if (state.isAdmin) {
    state.isAdmin = false;
  } else {
    const password = prompt("Enter admin password:");
    if (password === "admin123") {
      state.isAdmin = true;
    } else {
      alert("Wrong password.");
    }
  }

  renderAdminStatus();
  renderAdminTable();
});

themeToggle.addEventListener("click", function () {
  const html = document.documentElement;
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  html.setAttribute("data-theme", newTheme);
  themeToggle.textContent = newTheme === "dark" ? "🌙" : "☀️";
});

function renderAll() {
  renderCharacters();
  renderFavorites();
  renderMovieRatings();
  renderComments();
  renderAdminTable();
  renderAdminStatus();
  updateDashboard();
}

renderAll();