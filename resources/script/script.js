
async function loadData() {
    const RESPONSE = await fetch("https://api.tvmaze.com/shows");

    if (!RESPONSE.ok) {
        console.log(RESPONSE.status);
        return false;
    }

    return RESPONSE.json();
}

let serie = await loadData("series");

let body = document.querySelector("body");

body.innerHTML = 
`
   <div class="catalogo" id="catalogo"></div>
`;

let catalogo = document.querySelector(".catalogo");

serie.forEach(item => {
    catalogo.innerHTML += `
    <div class="card">
        <img src="${item.image?.medium}">
        <h2>${item.name}</h2>
        <p>${item.summary}</p>
        <p>${item.genres}</p>
        <p>${item.premiered}</p>
    </div>
    `;
});
