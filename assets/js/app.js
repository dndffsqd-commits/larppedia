document.addEventListener("DOMContentLoaded", () => {
    // 1. Автогенерация оглавления (Содержания)
    const tocBox = document.getElementById("toc");
    const tocList = document.getElementById("toc-list");
    const headings = document.querySelectorAll(".mw-parser-output h2, .mw-parser-output h3");

    if (tocBox && tocList) {
        if (headings.length === 0) {
            tocBox.style.display = "none";
        } else {
            let h2Count = 0;
            let h3Count = 0;
            let currentH2Li = null;

            headings.forEach((heading, index) => {
                if (!heading.id) heading.id = "section-" + index;
                const titleText = heading.textContent;

                const li = document.createElement("li");
                const a = document.createElement("a");
                a.href = "#" + heading.id;

                if (heading.tagName === "H2") {
                    h2Count++;
                    h3Count = 0;
                    a.textContent = `${h2Count}. ${titleText}`;
                    li.appendChild(a);
                    tocList.appendChild(li);
                    currentH2Li = li;
                } else if (heading.tagName === "H3" && currentH2Li) {
                    h3Count++;
                    a.textContent = `${h2Count}.${h3Count}. ${titleText}`;
                    li.appendChild(a);

                    let subUl = currentH2Li.querySelector("ul");
                    if (!subUl) {
                        subUl = document.createElement("ul");
                        currentH2Li.appendChild(subUl);
                    }
                    subUl.appendChild(li);
                }
            });
        }
    }

    // 2. Живой поиск по всем статьям
    const articles = window.SITE_ARTICLES || [];
    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");

    if (searchInput && searchResults) {
        searchInput.addEventListener("input", () => {
            const query = searchInput.value.toLowerCase().trim();
            searchResults.innerHTML = "";
            if (!query) {
                searchResults.style.display = "none";
                return;
            }
            const matches = articles.filter(a => a.title.toLowerCase().includes(query));
            if (matches.length > 0) {
                matches.forEach(item => {
                    const link = document.createElement("a");
                    link.href = item.url;
                    link.textContent = item.title;
                    searchResults.appendChild(link);
                });
            } else {
                searchResults.innerHTML = `<div style="padding:6px 8px; color:#54595d; font-size:12px;">Ничего не найдено</div>`;
            }
            searchResults.style.display = "block";
        });

        document.addEventListener("click", (e) => {
            if (!e.target.closest(".mw-search")) {
                searchResults.style.display = "none";
            }
        });
    }

    // 3. Кнопка "Случайная статья"
    const randomBtn = document.getElementById("random-article");
    if (randomBtn && articles.length > 0) {
        randomBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const forcesOnly = articles.filter(a => a.title !== "Заглавная страница");
            const pool = forcesOnly.length > 0 ? forcesOnly : articles;
            const randomItem = pool[Math.floor(Math.random() * pool.length)];
            window.location.href = randomItem.url;
        });
    }
});

function toggleToc() {
    const list = document.getElementById("toc-list");
    const btn = document.querySelector(".toc-toggle");
    if (list.style.display === "none") {
        list.style.display = "block";
        btn.textContent = "[скрыть]";
    } else {
        list.style.display = "none";
        btn.textContent = "[показать]";
    }
}
