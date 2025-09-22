

const movieDetailsDiv = document.getElementById('movie-details');

fetch("https://docs.google.com/document/d/1KKqnHX4woJXQD1DSARTOcFD66uniLy0qwJFoHmmQDbA/edit?tab=t.0")
    .then(response => response.json())     
    .then(data => {
        const films = data.films; 
        const filmsHTML =
            `<h2>${film.title}</h2>
            <p><strong>Show time:</strong> ${film.showtime}</p>
            <p><strong>Available tickets:</strong> ${film.capacity - film.tickets_sold}</p>

            
        filmDetailsDiv.innerHTML = filmHTML;

    })

    
    })



    FileList.addEventListener("click", () => {
        showDetails(film);
    });

    movieDetailsDiv.addEventListener("click", () => {
        showDetails(film);
    }); 

    const

    function showDetails(movie) {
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













