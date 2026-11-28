async function voteCoffee(coffeeId, button) {

    button.disabled = true;
    button.textContent = "Voting...";

    try {

        const response = await fetch(`/vote/${coffeeId}`, {
            method: "POST"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Voting failed");
        }

        const voteElement = document.getElementById(
            `votes-${coffeeId}`
        );

        if (voteElement) {
            voteElement.textContent = data.votes;
        }

        button.textContent = "✓ Voted!";

        setTimeout(() => {
            button.disabled = false;
            button.textContent = "Vote Now ↑";
        }, 1000);

    }

    catch (error) {

        console.error("Voting Error:", error);

        alert("Unable to submit your vote. Please try again!");

        button.disabled = false;
        button.textContent = "Vote Now ↑";

    }
}

function searchCoffee() {

    const searchInput = document.getElementById(
        "coffeeSearch"
    );

    const searchValue = searchInput.value.toLowerCase().trim();

    const cards = document.querySelectorAll(
        "#coffeeGrid .coffee-card"
    );

    let found = 0;

    cards.forEach(card => {

        const coffeeName = card.querySelector("h3")
            .textContent.toLowerCase();

        if (coffeeName.includes(searchValue)) {

            card.style.display = "";

            found++;

        } else {

            card.style.display = "none";

        }

    });

    const noResults = document.getElementById("noResults");

    noResults.style.display = found === 0 ? "block" : "none";

}


document.addEventListener("DOMContentLoaded", function () {

    const navigationLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    navigationLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

});


console.log(
    "☕ Welcome to BREW & VOTE - Coffee Lovers Club!"
);

console.log(
    "Explore your favourite coffee and cast your vote!"
);