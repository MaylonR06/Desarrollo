function getCharacters() {
    const url = "https://dragonball-api.com/api/characters";
    fetch(url)
        .then(res => res.json())
        .then(res => {
            const items = res.items;
            const container = document.getElementById("character-list");
            container.innerHTML = "";

            items.forEach(element => {
                const card = document.createElement("div");
                card.classList.add("character-card");
                card.innerHTML = `
                    <img src="${element.image}" alt="${element.name}" width="120">
                    <h3>${element.name}</h3>
                `;


                card.addEventListener("click", () => {
                    const infoDiv = document.getElementById("informacionPj");


                    let genero = element.gender || "Desconocido";
                    if (genero.toLowerCase() === "male") genero = "Hombre";
                    else if (genero.toLowerCase() === "female") genero = "Mujer";

                    infoDiv.innerHTML = `
                        <img src="${element.image}" alt="${element.name}" width="150">
                        <h2>${element.name}</h2>
                        <p><strong>Raza:</strong> ${element.race || "Desconocida"}</p>
                        <p><strong>Género:</strong> ${genero}</p>
                        <p><strong>Descripción:</strong> ${element.description || "Sin descripción disponible"}</p>
                    `;
                });

                container.appendChild(card);
            });
        });
}