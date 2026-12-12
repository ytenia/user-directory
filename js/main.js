import { getUsers } from "./api.js";
import { getPosts } from "./posts.js";
import { KEYS, load, save, saveCache, loadCache } from "./storage.js";
import { renderUsers, showMessage } from "./ui.js";

const state = {
  users: [],
  favs: load(KEYS.favs, []),
  search: "",
  favOnly: false,
  sort: "name",
  openId: null,
  posts: [],
};

function visibleUsers() {
  return state.users
    .filter((u) => u.name.toLowerCase().includes(state.search))
    .filter((u) => !state.favOnly || state.favs.includes(u.id))
    .sort((a, b) => a[state.sort].localeCompare(b[state.sort]));
}

const render = () => renderUsers(visibleUsers(), state.favs, state.openId, state.posts);

document.getElementById("search").addEventListener("input", (e) => {
  state.search = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById("sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

document.getElementById("favOnly").addEventListener("change", (e) => {
  state.favOnly = e.target.checked;
  render();
});

document.getElementById("list").addEventListener("click", async (e) => {
  const li = e.target.closest("li[data-id]");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (e.target.matches(".fav")) {
    state.favs = state.favs.includes(id)
      ? state.favs.filter((f) => f !== id)
      : [...state.favs, id];
    save(KEYS.favs, state.favs);
    render();
  }

  if (e.target.matches(".name")) {
    if (state.openId === id) {
      state.openId = null;
      state.posts = [];
      return render();
    }
    state.openId = id;
    let cached = loadCache(KEYS.posts(id));
    if (!cached) {
      cached = await getPosts(id);
      saveCache(KEYS.posts(id), cached);
    }
    state.posts = cached;
    render();
  }
});

const refreshBtn = document.getElementById("refresh");

async function loadUsers(force = false) {
  const cached = force ? null : loadCache(KEYS.users);
  if (cached) {
    state.users = cached;
    render();
    showMessage(`${cached.length} users (from cache)`);
    return;
  }
  showMessage("Loading...");
  refreshBtn.disabled = true;
  try {
    state.users = await getUsers();
    saveCache(KEYS.users, state.users);
    render();
  } catch (err) {
    showMessage(err.message, true);
  } finally {
    refreshBtn.disabled = false;
  }
}

refreshBtn.addEventListener("click", () => loadUsers(true));
loadUsers();

// ui.js should not call fetch or localStorage directly because its
// only responsibility is rendering DOM from the data passed to it. keeping
// network requests and storage separate makes the UI predictable, reusable, also
// easy to test without depending on APIs or browser storage.
