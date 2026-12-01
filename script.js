
const buttons = document.querySelectorAll(".sidebar button");

const header = document.querySelector("header");
const stats = document.querySelector(".stats");
const booksTitle = document.querySelector(".main > h2");
const books = document.querySelector(".books");
const members = document.querySelector(".management .panel:first-child");
const issue = document.querySelector(".management .panel:last-child");
const management = document.querySelector(".management");

function showSection(section) {
    header.style.display = "block";
    stats.style.display = "none";
    booksTitle.style.display = "none";
    books.style.display = "none";
    management.style.display = "none";

    if (section === "Home") {
        stats.style.display = "flex";
        booksTitle.style.display = "block";
        books.style.display = "flex";
        management.style.display = "flex";
    }

    if (section === "Books") {
        booksTitle.style.display = "block";
        books.style.display = "flex";
    }

    if (section === "Members") {
        management.style.display = "flex";
        members.style.display = "block";
        issue.style.display = "none";
    }

    if (section === "Issue / Return") {
        management.style.display = "flex";
        members.style.display = "none";
        issue.style.display = "block";
    }

    header.querySelector("p").innerText =
        section === "Home" ? "Welcome to the Library!" :
        section === "Books" ? "Explore Our Book Collection" :
        section === "Members" ? "Our Library Members" :
        "Manage Your Books";
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        members.style.display = "block";
        issue.style.display = "block";
        showSection(button.innerText.replace(/^[^\w]+/, "").trim());
    });
});

// Issue book
function issueBook() {
    const member = document.getElementById("member").value;
    const book = document.getElementById("book").value;
    const message = document.getElementById("message");

    if (!member || !book) {
        message.innerText = "Please fill in both fields!";
        return;
    }

    message.innerText = "✓ " + book +
        " successfully issued to " + member + "!";
    document.getElementById("member").value = "";
    document.getElementById("book").value = "";


    let issued = document.getElementById("issuedBooks");
    let available = document.getElementById("availableBooks");

    issued.innerText = Number(issued.innerText) + 1;
    available.innerText = Number(available.innerText) - 1;
    
}

// Return book
function returnBook() {
    const book = document.getElementById("book").value;
    const message = document.getElementById("message");

    if (!book) {
        message.innerText = "Please enter the book name!";
        return;
    }

    message.innerText = "✓ " + book + " successfully returned!";
    document.getElementById("book").value = "";


    let issued = document.getElementById("issuedBooks");
    let available = document.getElementById("availableBooks");

    issued.innerText = Number(issued.innerText) - 1;
    available.innerText = Number(available.innerText) + 1;
}

// Show Home initially
showSection("Home");

