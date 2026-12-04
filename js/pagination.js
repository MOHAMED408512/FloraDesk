// the page we are on (starts at 1)
let currentPage = 1

export function startPagination() {
    const container = document.getElementById("plantsContainer")
    const pagination = document.getElementById("pagination")

    // the cards already shown on the screen
    const cards = container.children
    const totalPages = Math.ceil(cards.length / 9)

    // if the page does not exist anymore, go back
    if (currentPage > totalPages) {
        currentPage = totalPages
    }
    if (currentPage < 1) {
        currentPage = 1
    }

    // hide the cards that are not on this page
    for (let i = 0; i < cards.length; i++) {
        if (i >= (currentPage - 1) * 9 && i < currentPage * 9) {
            cards[i].classList.remove("hidden")
        } else {
            cards[i].classList.add("hidden")
        }
    }

    //// empty the buttons
    pagination.innerHTML = ""

    // with only one page, no buttons are needed
    if (totalPages <= 1) {
        return
    }

    // button <
    const prevButton = document.createElement("button")
    prevButton.textContent = "<"
    prevButton.className = "px-4 py-2 rounded bg-green-300"
    prevButton.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage = currentPage - 1
            startPagination()
        }
    })

    // the current page number
    const pageNumber = document.createElement("span")
    pageNumber.textContent = currentPage
    pageNumber.className = "px-4 py-2 rounded bg-green-700 text-white"

    // button >
    const nextButton = document.createElement("button")
    nextButton.textContent = ">"
    nextButton.className = "px-4 py-2 rounded bg-green-300"
    nextButton.addEventListener("click", () => {
        if (currentPage < totalPages) {
            currentPage = currentPage + 1
            startPagination()
        }
    })

    // show them in the page
    pagination.appendChild(prevButton)
    pagination.appendChild(pageNumber)
    pagination.appendChild(nextButton)
}