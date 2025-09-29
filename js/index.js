

const ol = document.querySelector("#films");

function fetchMovieDetails() {
const endpoint = "https://localhost:3000/films/1";

fetch("endpoint")
    .then(response => response.json())     
    .then(movieData  => {
        renderMovieDetails(movieData);
    })

    .catch(error => console.error("Error fetching movie data:", error));
}           
function renderMovieDetails(films) {
    const availableTickets = film.capacity - film.tickets_sold;

    document.getElementById("poster").src = film.poster;
    document.getElementById("title").textContent = film.title;
    document.getElementById("runtime").textContent = `${film.runtime} minutes`;
    document.getElementById("showtime").textContent = film.showtime;
    document.getElementById("ticketsCount").textContent = ticketsCount;
    document.getElementById("description").textContent = film.description;

    function fetchAllMovies() {
        const endpoint = ("https://localhost:3000/films");
        fetch(endpoint)
        .then(response => response.json())
        .then(films => {
            document.getElementById("films").innerHTML = "";
            films.forEach(film => {
                renderFilmMenu(film);
            });
        })
        .catch(error => console.error("Error fetching films:", error));
    }
}

    function renderFilmMenu(films) {
        const li = document.createElement("li");
        li.className = "film item";
        li.textContent = film.title;

        li.addEventListener("click", () => {
            fetch(`https://localhost:3000/films/${film.id}`)
            .then(response => response.json())
            .then(renderMovieDetails);
        });

        document.getElementById("films").appendChild(li);
    }

    function buyTicket(filmId,currentTicketsSold) {
        const newTicketsSold = currentTicketsSold + 1;
        fetch(`https://localhost:3000/films/${filmId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({tickets_sold: newTicketsSold}),
        })
        
        function updateBuyButton(filmId,availableTickets) {
            const buyButton = document.getElementById("buy-ticket-btn");
            if(availableTickets > 0) {
                buyButton.textContent = 'Buy ticket';
                buyButton.disabled = false;
            }
                    buyButton.onclick = () => {
                        const newAvailable = availableTickets - 1;
                        document.getElementById("ticketsCount").textContent = newAvailable;
        
                        if(newAvailable === 0) {
                            updateBuyButton(filmId, 0);
                        
        
                        buyTicket(filmId, currentTicketSold);
                    ;
                } else {
                    buyButton.textContent = 'Sold Out';
                    buyButton.disabled = true;
                    buyButton.onclick = null;
                }
            }
        }


   
       
        for(film of films) {
            ol.innerHtml += `<li>${film.title}</li>`;
        }
        
        const detailsHTML = `
            <h2>${film.title}</h2>
            <p><strong>Showtime:</strong> ${film.showtime}</p>
            <p><strong>Available tickets:</strong> ${film.capacity - film.tickets_sold}</p>
            <button id="buy-ticket-btn">Buy Ticket</button>
        `;
        
        const buyTicketBtn = 
        document.getElementById('buy-ticket-btn');
        buyTicketBtn.addEventListener('click', () => {
            if(film.tickets_sold < film.capacity) {
                film.tickets_sold ++;
                showDetails(movie);

                alert("Ticket purchased successfully!");
            } else {
                alert("Sorry, no tickets available.");      

            }
        });
            }













