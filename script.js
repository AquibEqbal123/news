const apikey = "b2d4124bb98b4597ae8f08462519b7a3";

const blogContainer = document.getElementById("bolg-container");
const searchField = document.getElementById("search-input");
const searchButton = document.getElementById("search-button")

async function fatchRandomNews() {
    try {
        const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&pageSize=50&apikey=${apikey}`;
        const response = await fetch(apiUrl);
        const data = await response.json();
        return data.articles;

    } catch (error) {
        console.error("Enter fatchinf random news", error);
        return [];

    }
}

searchButton.addEventListener("click", async () => {
    const query = searchField.value.trim()
    if (query !== "") {
        try {
            const articles = await fetchNewsQuery(query);
            displayBolgs(articles);
        } catch (error) {
            console.log("Enter fatching news by query", error);
        }
    }
});

async function fetchNewsQuery(query) {
    try {
        const apiUrl = `https://newsapi.org/v2/everything?q=${query}&pageSize=20&apikey=${apikey}`;
        const response = await fetch(apiUrl);
        const data = await response.json();
        return data.articles;

    } catch (error) {
        console.error("Enter fatchinf random news", error);
        return [];

    }
}

function displayBolgs(articles) {
    blogContainer.innerHTML = "";
    articles.forEach((article) => {
        const blogCard = document.createElement("div");
        blogCard.classList.add("blog-card");
        const img = document.createElement("img");
        img.src = article.urlToImage;
        img.alt = article.title;


        const title = document.createElement("h2");
        const truncatedTitle = article.title.length > 50
            ? article.title.substring(0, 50) + "..." : article.title;
        title.textContent = truncatedTitle;


        const description = document.createElement("p");
        const descText = article.description ? article.description : "No description available";
        const truncatedDec = descText.length > 120 ? descText.slice(0, 120) + "..." : descText;
        description.textContent = truncatedDec;



        blogCard.appendChild(img);
        blogCard.appendChild(title);
        blogCard.appendChild(description);
        blogCard.addEventListener("click", () => {
            window.open(article.url, "_blank");
        });
        blogContainer.appendChild(blogCard);

    });
}

(async () => {
    try {
        const articles = await fatchRandomNews();
        displayBolgs(articles);
    } catch (error) {
        console.log("Enter fatching random news", error);

    }
})();