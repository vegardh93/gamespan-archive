// Navigation
const menuButton = document.getElementById("menu-button");
const mainNavigation = document.getElementById("main-navigation");

// Toggle the navigation menu and update its accessibility state.
function toggleNavigation() {
    const isMenuOpen = mainNavigation.classList.toggle("navigation--open");

    menuButton.setAttribute("aria-expanded", isMenuOpen);
}

menuButton.addEventListener("click", toggleNavigation);

// Game Cards
function createGameCard(game, headingTag) {
    const gameCard = document.createElement("a");
    gameCard.classList.add("game-card");
    gameCard.href = `./game.html?id=${game.id}`;

    const gameCover = document.createElement("img");
    gameCover.classList.add("game-card__cover");
    gameCover.src = game.coverImage;
    gameCover.alt = `Cover art for ${game.title}`;

    const gameContent = document.createElement("div");
    gameContent.classList.add("game-card__content");

    const gameTitle = document.createElement(headingTag);
    gameTitle.classList.add("game-card__title");
    gameTitle.textContent = game.title;

    const gameMetadata = document.createElement("p");
    gameMetadata.classList.add("game-card__metadata");

    // Extract the release year from the release date.
    const releaseYear = game.releaseDate.slice(0, 4);

    gameMetadata.textContent = releaseYear + " | " + game.primaryGenre;

    // Assemble the game card.
    gameContent.append(gameTitle, gameMetadata);
    gameCard.append(gameCover, gameContent);

    return gameCard;
}

// Game Catalog
function renderGameCatalog(gameList) {
    const gameCatalogGrid = document.getElementById("game-catalog-grid");
    const gameResultsCount = document.getElementById("game-results-count");

    if (gameCatalogGrid) {
        // Clear previously rendered game cards.
        gameCatalogGrid.textContent = "";

        gameList.forEach(function(game) {
            const gameCard = createGameCard(game, "h2");
            gameCatalogGrid.append(gameCard);
        });

        gameResultsCount.textContent = gameList.length + " games found";
    }
}

// Genre Filter
function populateGenreFilter() {
    const genreFilter = document.getElementById("genre-filter");

    if (genreFilter) {
        genres.forEach(function(genre) {
            const option = document.createElement("option");

            option.value = genre.name;
            option.textContent = genre.name;

            genreFilter.append(option);
        });
    }
}

// Platform Filter
function populatePlatformFilter() {
    const platformFilter = document.getElementById("platform-filter");

    if (platformFilter) {
        platforms.forEach(function(platform) {
            const option = document.createElement("option");

            option.value = platform.name;
            option.textContent = platform.name;

            platformFilter.append(option);
        });
    }
}

// Game Search and Filtering
function updateGameCatalog() {
    const gameSearch = document.getElementById("game-search");
    const genreFilter = document.getElementById("genre-filter");
    const platformFilter = document.getElementById("platform-filter");

    if (gameSearch) {
        const searchText = gameSearch.value.toLowerCase().trim();
        const selectedGenre = genreFilter.value;
        const selectedPlatform = platformFilter.value;

        const matchingGames = games.filter(function(game) {
            const matchesSearch = game.title.toLowerCase().includes(searchText);
            const matchesGenre = selectedGenre === "all" || game.genres.includes(selectedGenre);
            const matchesPlatform = selectedPlatform === "all" || game.platforms.includes(selectedPlatform);

            return matchesSearch && matchesGenre && matchesPlatform;
        });

        renderGameCatalog(matchingGames);
    }
}

// Game Catalog Initialization
function initializeGameCatalog() {
    const gameSearch = document.getElementById("game-search");
    const genreFilter = document.getElementById("genre-filter");
    const platformFilter = document.getElementById("platform-filter");

    if (gameSearch) {
        populateGenreFilter();
        populatePlatformFilter();

        gameSearch.addEventListener("input", updateGameCatalog);
        genreFilter.addEventListener("change", updateGameCatalog);
        platformFilter.addEventListener("change", updateGameCatalog);

        updateGameCatalog();
    }
}

initializeGameCatalog();

// Featured Games
function renderFeaturedGames() {
    const featuredGamesGrid = document.getElementById("featured-games-grid");

    // Only render featured games on the home page.
    if (featuredGamesGrid) {
        const featuredGames = games.filter(function(game) {
            return game.featured === true;
        });

        featuredGames.forEach(function(game) {
            const gameCard = createGameCard(game, "h3");
            featuredGamesGrid.append(gameCard);
        });
    }
}

renderFeaturedGames();

// Timeless Classics
function renderTimelessClassics() {
    const timelessClassicsGrid = document.getElementById("timeless-classics-grid");

    // Only render timeless classics on the home page.
    if (timelessClassicsGrid) {
        const timelessClassics = games.filter(function(game) {
            return game.timelessClassic === true;
        });

        timelessClassics.forEach(function(game) {
            const gameCard = createGameCard(game, "h3");
            timelessClassicsGrid.append(gameCard);
        });
    }
}

renderTimelessClassics();