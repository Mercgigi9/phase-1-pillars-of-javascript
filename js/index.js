

const movieDetailsDiv = document.getElementById('movie-details');

fetch("https://docs.google.com/document/d/1KKqnHX4woJXQD1DSARTOcFD66uniLy0qwJFoHmmQDbA/edit?tab=t.0")
    .then(response => response.json())     
    .then(data => {
        const movie = data.movie; 
        const movieHTML =
            `<h2>${movie.title}</h2>
            <p><strong>Director:</strong> ${movie.director}</p>
            <p><strong>Release Year:</strong> ${movie.releaseYear}</p>
            
            <p><strong>Genre:</strong> ${movie.genre}</p>
            <p><strong>Rating:</strong> ${movie.rating}</p>
            <p><strong>Description:</strong> ${movie.description}</p>`;
        movieDetailsDiv.innerHTML = movieHTML;
    })
    .catch(error => {
        console.error("Error fetching movie details:", error);
        movieDetailsDiv.innerHTML = "<p>Failed to load movie details.</p>";

    
    })



    FileList.addEventListener("click", () => {
        showDetails(film);
    });

    movieDetailsDiv.addEventListener("click", () => {
        showDetails(movie);
    }); 

    function showDetails(movie) {
        const detailsHTML = `
            <h2>${movie.title}</h2>
            <p><strong>Showtime:</strong> ${movie.howtime}</p>
            <p><strong>Available tickets:</strong> ${movie.capacity - movie.tickets_sold}</p>
            <button id="buy-ticket-btn">Buy Ticket</button>
        `;
        
        const buyTicketBtn = 
        document.getElementById('buy-ticket-btn');
        buyTicketBtn.addEventListener('click', () => {
            if(movie.tickets_sold < movie.capacity) {
                movie.tickets_sold ++;
                showDetails(movie);

                alert("Ticket purchased successfully!");
            } else {
                alert("Sorry, no tickets available.");      

            }
        });
            }













