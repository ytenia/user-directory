const list = document.getElementById("list");
const msg = document.getElementById("msg");

export function showMessage(text, isError = false) {
  msg.textContent = text;
  msg.style.color = isError ? "crimson" : "gray";
}

export function renderUsers(users, favs, openId = null, posts = []) {
  list.innerHTML = "";
  if (users.length === 0) return showMessage("No users found");
  showMessage(`${users.length} users`);

  for (const u of users) {
    const li = document.createElement("li");
    li.dataset.id = u.id;

    const btn = document.createElement("button");
    btn.className = "fav";
    btn.textContent = favs.includes(u.id) ? "★" : "☆";

    const info = document.createElement("span");
    info.className = "name";
    info.style.cursor = "pointer";
    info.textContent = `${u.name} - ${u.email} (${u.city})`;

    li.append(btn, info);

    if (openId === u.id) {
      const ul = document.createElement("ul");
      for (const p of posts) {
        const item = document.createElement("li");
        item.textContent = p.title;
        ul.append(item);
      }
      li.append(ul);
    }

    list.append(li);
  }
}
