// Page 4: Movie Details and Booking

// Select the movie that was clicked (for example movie.html#m3 selects movie 3)
var number = window.location.hash.replace("#m", "");
if (number != "") {
    document.getElementById("movie").selectedIndex = number - 1;
}
total();

// Calculate the total price
function total() {
    var moviePrice = Number(document.getElementById("movie").value);
    var seatPrice = Number(document.getElementById("seat").value);
    var tickets = Number(document.getElementById("tickets").value);

    var result = (moviePrice + seatPrice) * tickets;
    document.getElementById("total").innerHTML = result;
}

// Confirm booking
function book() {
    var date = document.getElementById("date").value;
    var tickets = document.getElementById("tickets").value;

    if (localStorage.getItem("loggedIn") != "yes") {
        alert("Please login or sign up first to book tickets");
        window.location.href = "index.html";
    } else if (date == "") {
        alert("Please select a date");
    } else if (tickets < 1) {
        alert("Please select at least 1 ticket");
    } else {
        alert("Booking confirmed! Total: Rs. " + document.getElementById("total").innerHTML);
    }
}