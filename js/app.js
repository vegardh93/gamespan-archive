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
    const gameCatalogEmpty = document.getElementById("game-catalog-empty");

    if (gameCatalogGrid) {
        // Clear previously rendered game cards.
        gameCatalogGrid.textContent = "";

        gameList.forEach(function(game) {
            const gameCard = createGameCard(game, "h2");
            gameCatalogGrid.append(gameCard);
        });

        // Update the results counter.
        if (gameList.length === 1) {
            gameResultsCount.textContent = "1 game found";
        } else {
            gameResultsCount.textContent = gameList.length + " games found";
        }

        // Display a message when no games match the selected criteria.
        if (gameList.length === 0) {
            gameCatalogEmpty.hidden = false;
        } else {
            gameCatalogEmpty.hidden = true;
        }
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

// Release Year Filter
function populateReleaseYearFilter() {
    const releaseYearFilter = document.getElementById("release-year-filter");

    if (releaseYearFilter) {
        const releaseYears = [];

        // Collect unique release years.
        games.forEach(function(game) {
            const releaseYear = game.releaseDate.slice(0, 4);

            if (!releaseYears.includes(releaseYear)) {
                releaseYears.push(releaseYear);
            }
        });

        // Sort release years from newest to oldest.
        releaseYears.sort();
        releaseYears.reverse();

        releaseYears.forEach(function(releaseYear) {
            const option = document.createElement("option");

            option.value = releaseYear;
            option.textContent = releaseYear;

            releaseYearFilter.append(option);
        });
    }
}

// Game Sorting
function sortGames(gameList, selectedSort) {
    if (selectedSort === "titleAscending") {
        gameList.sort(function(firstGame, secondGame) {
            return firstGame.title.localeCompare(secondGame.title);
        });
    } else if (selectedSort === "titleDescending") {
        gameList.sort(function(firstGame, secondGame) {
            return secondGame.title.localeCompare(firstGame.title);
        });
    } else if (selectedSort === "releaseYearDescending") {
        gameList.sort(function(firstGame, secondGame) {
            return secondGame.releaseDate.slice(0, 4) - firstGame.releaseDate.slice(0, 4);
        });
    } else if (selectedSort === "releaseYearAscending") {
        gameList.sort(function(firstGame, secondGame) {
            return firstGame.releaseDate.slice(0, 4) - secondGame.releaseDate.slice(0, 4);
        });
    }

    return gameList;
}

// Game Search and Filtering
function updateGameCatalog() {
    const gameSearch = document.getElementById("game-search");
    const genreFilter = document.getElementById("genre-filter");
    const platformFilter = document.getElementById("platform-filter");
    const releaseYearFilter = document.getElementById("release-year-filter");
    const gameSort = document.getElementById("game-sort");

    if (gameSearch) {
        const searchText = gameSearch.value.toLowerCase().trim();
        const selectedGenre = genreFilter.value;
        const selectedPlatform = platformFilter.value;
        const selectedReleaseYear = releaseYearFilter.value;
        const selectedSort = gameSort.value;

        const matchingGames = games.filter(function(game) {
            const releaseYear = game.releaseDate.slice(0, 4);

            const matchesSearch = game.title.toLowerCase().includes(searchText);
            const matchesGenre = selectedGenre === "all" || game.genres.includes(selectedGenre);
            const matchesPlatform = selectedPlatform === "all" || game.platforms.includes(selectedPlatform);
            const matchesReleaseYear = selectedReleaseYear === "all" || releaseYear === selectedReleaseYear;

            return matchesSearch && matchesGenre && matchesPlatform && matchesReleaseYear;
        });

        const sortedGames = sortGames(matchingGames, selectedSort);

        renderGameCatalog(sortedGames);
    }
}

// Reset Filters
function resetGameCatalog() {
    const gameSearch = document.getElementById("game-search");
    const genreFilter = document.getElementById("genre-filter");
    const platformFilter = document.getElementById("platform-filter");
    const releaseYearFilter = document.getElementById("release-year-filter");
    const gameSort = document.getElementById("game-sort");

    // Restore the default values.
    gameSearch.value = "";
    genreFilter.value = "all";
    platformFilter.value = "all";
    releaseYearFilter.value = "all";
    gameSort.value = "titleAscending";

    updateGameCatalog();
}

// Platform Filter from URL
function applyPlatformFilterFromUrl(platformFilter) {
    const selectedPlatform = platforms.find(function(platform) {
        return window.location.search === "?platform=" + encodeURIComponent(platform.name);
    });

    // Apply the platform filter if a matching platform is found.
    if (selectedPlatform) {
        platformFilter.value = selectedPlatform.name;
    }
}

// Genre Filter from URL
function applyGenreFilterFromUrl(genreFilter) {
    const selectedGenre = genres.find(function(genre) {
        return window.location.search === "?genre=" + encodeURIComponent(genre.name);
    });

    // Apply the genre filter if a matching genre is found.
    if (selectedGenre) {
        genreFilter.value = selectedGenre.name;
    }
}

// Game Catalog Initialization
function initializeGameCatalog() {
    const gameSearch = document.getElementById("game-search");
    const genreFilter = document.getElementById("genre-filter");
    const platformFilter = document.getElementById("platform-filter");
    const releaseYearFilter = document.getElementById("release-year-filter");
    const gameSort = document.getElementById("game-sort");
    const resetFiltersButton = document.getElementById("reset-filters-button");

    if (gameSearch) {
        populateGenreFilter();
        populatePlatformFilter();
        populateReleaseYearFilter();
        applyPlatformFilterFromUrl(platformFilter);
        applyGenreFilterFromUrl(genreFilter);

        gameSearch.addEventListener("input", updateGameCatalog);
        genreFilter.addEventListener("change", updateGameCatalog);
        platformFilter.addEventListener("change", updateGameCatalog);
        releaseYearFilter.addEventListener("change", updateGameCatalog);
        gameSort.addEventListener("change", updateGameCatalog);
        resetFiltersButton.addEventListener("click", resetGameCatalog);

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

// Selected Game
function getSelectedGame() {
    const gameId = window.location.search.slice(4);

    // Find the game that matches the ID in the URL.
    const selectedGame = games.find(function(game) {
        return game.id === gameId;
    });

    return selectedGame;
}

// Game Details
function renderGameDetails() {
    const gameTitle = document.getElementById("game-title");

    // Only render game details on the game details page.
    if (gameTitle) {
        const selectedGame = getSelectedGame();

        if (selectedGame) {
            const gameCover = document.getElementById("game-cover");
            const gameDescription = document.getElementById("game-description");
            const gameReleaseDate = document.getElementById("game-release-date");
            const gameDeveloper = document.getElementById("game-developer");
            const gamePublisher = document.getElementById("game-publisher");
            const gameGenres = document.getElementById("game-genres");
            const gamePlatforms = document.getElementById("game-platforms");

            // Create the cover image.
            const coverImage = document.createElement("img");
            coverImage.src = selectedGame.coverImage;
            coverImage.alt = "Cover art for " + selectedGame.title;

            gameCover.append(coverImage);

            // Display game information.
            gameTitle.textContent = selectedGame.title;
            gameDescription.textContent = selectedGame.description;
            gameReleaseDate.textContent = selectedGame.releaseDate;
            gameDeveloper.textContent = selectedGame.developer;
            gamePublisher.textContent = selectedGame.publisher;
            gameGenres.textContent = selectedGame.genres.join(", ");
            gamePlatforms.textContent = selectedGame.platforms.join(", ");

            document.title = "GameSpan Archive | " + selectedGame.title;
        } else {
            // Handle missing or invalid game identifiers.
            const gameDetailsLayout = document.querySelector(".game-details__layout");
            const gameDescription = document.getElementById("game-description");

            gameTitle.textContent = "Game Not Found";
            gameDescription.textContent = "The requested game could not be found in the database.";

            gameDetailsLayout.classList.add("game-details__layout--not-found");

            document.title = "GameSpan Archive | Game Not Found";
        }
    }
}

renderGameDetails();

// Random Game Selection
function getRandomGame() {
    // Generate a random index within the game database.
    const randomIndex = Math.floor(Math.random() * games.length);

    // Return the game at the randomly selected index.
    return games[randomIndex];
}

// Random Game Navigation
function openRandomGame() {
    const randomGame = getRandomGame();

    // Navigate to the selected game's details page.
    window.location.href = "./game.html?id=" + randomGame.id;
}

const randomGameButton = document.getElementById("random-game-button");

if (randomGameButton) {
    randomGameButton.addEventListener("click", openRandomGame);
}

// Platform Card
function createPlatformCard(platform) {
    const platformCard = document.createElement("article");
    platformCard.classList.add("platform-card");

    const platformTitle = document.createElement("h2");
    platformTitle.classList.add("platform-card__title");
    platformTitle.textContent = platform.name;

    const platformManufacturer = document.createElement("p");
    platformManufacturer.classList.add("platform-card__metadata");
    platformManufacturer.textContent = platform.manufacturer;

    const platformReleaseYear = document.createElement("p");
    platformReleaseYear.classList.add("platform-card__metadata");

    // Only display the release year if one is available.
    if (platform.releaseYear !== null) {
        platformReleaseYear.textContent = "Released: " + platform.releaseYear;
    }

    const platformLink = document.createElement("a");
    platformLink.classList.add("button", "button--primary", "platform-card__link");
    platformLink.href = "./games.html?platform=" + encodeURIComponent(platform.name);
    platformLink.textContent = "Browse Games";

    platformCard.append(platformTitle, platformManufacturer);

    if (platform.releaseYear !== null) {
        platformCard.append(platformReleaseYear);
    }

    platformCard.append(platformLink);

    return platformCard;
}

// Platform Catalog
function renderPlatformCatalog() {
    const platformCatalogGrid = document.getElementById("platform-catalog-grid");

    if (platformCatalogGrid) {
        platforms.forEach(function(platform) {
            const platformCard = createPlatformCard(platform);
            platformCatalogGrid.append(platformCard);
        });
    }
}

renderPlatformCatalog();

// Genre Card
function createGenreCard(genre) {
    const genreCard = document.createElement("article");
    genreCard.classList.add("genre-card");

    const genreTitle = document.createElement("h2");
    genreTitle.classList.add("genre-card__title");
    genreTitle.textContent = genre.name;

    const genreDescription = document.createElement("p");
    genreDescription.classList.add("genre-card__description");
    genreDescription.textContent = genre.description;

    const genreLink = document.createElement("a");
    genreLink.classList.add("button", "button--primary", "genre-card__link");
    genreLink.href = "./games.html?genre=" + encodeURIComponent(genre.name);
    genreLink.textContent = "Browse Games";

    genreCard.append(genreTitle, genreDescription, genreLink);

    return genreCard;
}

// Genre Catalog
function renderGenreCatalog() {
    const genreCatalogGrid = document.getElementById("genre-catalog-grid");

    if (genreCatalogGrid) {
        genres.forEach(function(genre) {
            const genreCard = createGenreCard(genre);
            genreCatalogGrid.append(genreCard);
        });
    }
}

renderGenreCatalog();

// Personal Library
const personalLibrary = loadPersonalLibrary();

// Load Personal Library
function loadPersonalLibrary() {
    const savedLibrary = localStorage.getItem("personalLibrary");

    if (savedLibrary) {
        return JSON.parse(savedLibrary);
    } else {
        return {
            favorites: [],
            wishlist: [],
            owned: [],
            completed: []
        };
    }
}

// Save Personal Library
function savePersonalLibrary() {
    localStorage.setItem("personalLibrary", JSON.stringify(personalLibrary));
}

// Library Management
function toggleLibraryGame(category, gameId) {
    const categoryGames = personalLibrary[category];
    const gameIndex = categoryGames.indexOf(gameId);

    if (gameIndex === -1) {
        // Add the game if it is not already in the category.
        categoryGames.push(gameId);
    } else {
        // Remove the game if it is already in the category.
        categoryGames.splice(gameIndex, 1);
    }

    // Save the updated personal library.
    savePersonalLibrary();

    // Update the library buttons.
    updateLibraryButtons();
}

// Favorites Management
function toggleFavoriteGame() {
    const selectedGame = getSelectedGame();

    if (selectedGame) {
        toggleLibraryGame("favorites", selectedGame.id);
    }
}

const favoriteButton = document.getElementById("favorite-button");

if (favoriteButton) {
    favoriteButton.addEventListener("click", toggleFavoriteGame);
}

// Wishlist Management
function toggleWishlistGame() {
    const selectedGame = getSelectedGame();

    if (selectedGame) {
        toggleLibraryGame("wishlist", selectedGame.id);
    }
}

const wishlistButton = document.getElementById("wishlist-button");

if (wishlistButton) {
    wishlistButton.addEventListener("click", toggleWishlistGame);
}

// Owned Games Management
function toggleOwnedGame() {
    const selectedGame = getSelectedGame();

    if (selectedGame) {
        toggleLibraryGame("owned", selectedGame.id);
    }
}

const ownedButton = document.getElementById("owned-button");

if (ownedButton) {
    ownedButton.addEventListener("click", toggleOwnedGame);
}

// Completed Games Management
function toggleCompletedGame() {
    const selectedGame = getSelectedGame();

    if (selectedGame) {
        toggleLibraryGame("completed", selectedGame.id);
    }
}

const completedButton = document.getElementById("completed-button");

if (completedButton) {
    completedButton.addEventListener("click", toggleCompletedGame);
}

// Library Button State
function updateLibraryButton(button, category, gameId, inactiveText, activeText) {
    if (personalLibrary[category].includes(gameId)) {
        button.classList.remove("button--secondary");
        button.classList.add("button--active");
        button.textContent = activeText;
    } else {
        button.classList.remove("button--active");
        button.classList.add("button--secondary");
        button.textContent = inactiveText;
    }
}

// Update Library Buttons
function updateLibraryButtons() {
    const selectedGame = getSelectedGame();

    if (selectedGame && favoriteButton) {
        updateLibraryButton(favoriteButton, "favorites", selectedGame.id, "Add to Favorites", "Remove from Favorites");
        updateLibraryButton(wishlistButton, "wishlist", selectedGame.id, "Add to Wishlist", "Remove from Wishlist");
        updateLibraryButton(ownedButton, "owned", selectedGame.id, "Mark as Owned", "Unmark as Owned");
        updateLibraryButton(completedButton, "completed", selectedGame.id, "Mark as Completed", "Unmark as Completed");
    }
}

updateLibraryButtons();

// Retrieve Library Games
function getLibraryGames(category) {
    const categoryGames = personalLibrary[category];

    // Find all games that belong to the selected library category.
    const matchingGames = games.filter(function(game) {
        return categoryGames.includes(game.id);
    });

    return matchingGames;
}

// Library Game Card
function createLibraryGameCard(game, category) {
    const libraryGameCard = document.createElement("div");
    libraryGameCard.classList.add("library-game-card");

    const gameCard = createGameCard(game, "h2");

    const removeButton = document.createElement("button");
    removeButton.classList.add("button", "button--secondary");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", "Remove " + game.title + " from this category");

    removeButton.addEventListener("click", function() {
        toggleLibraryGame(category, game.id);
        renderPersonalLibrary(category);
    });

    libraryGameCard.append(gameCard, removeButton);

    return libraryGameCard;
}

// Render Personal Library
function renderPersonalLibrary(category) {
    const libraryCatalogGrid = document.getElementById("library-catalog-grid");
    const libraryCatalogEmpty = document.getElementById("library-catalog-empty");

    if (libraryCatalogGrid) {
        const libraryGames = getLibraryGames(category);

        // Clear previously rendered game cards.
        libraryCatalogGrid.textContent = "";

        // Create a game card for each saved game.
        libraryGames.forEach(function(game) {
            const gameCard = createLibraryGameCard(game, category);
            libraryCatalogGrid.append(gameCard);
        });

        // Display a message when the selected category is empty.
        if (libraryGames.length === 0) {
            libraryCatalogEmpty.hidden = false;
        } else {
            libraryCatalogEmpty.hidden = true;
        }
    }
}

renderPersonalLibrary("owned");

// Library Category Selection
const libraryCategoryButtons = document.querySelectorAll(".library-categories__button");

// Select Library Category
function selectLibraryCategory(category, selectedButton) {
    // Remove the active state from all category buttons.
    libraryCategoryButtons.forEach(function(button) {
        button.classList.remove("library-categories__button--active");
    });

    // Highlight the selected category button.
    selectedButton.classList.add("library-categories__button--active");

    // Display games from the selected category.
    renderPersonalLibrary(category);
}

// Library Category Initialization
function initializeLibraryCategories() {
    const ownedGamesCategory = document.getElementById("owned-games-category");
    const favoritesCategory = document.getElementById("favorites-category");
    const wishlistCategory = document.getElementById("wishlist-category");
    const completedGamesCategory = document.getElementById("completed-games-category");

    if (ownedGamesCategory) {
        ownedGamesCategory.addEventListener("click", function() {
            selectLibraryCategory("owned", ownedGamesCategory);
        });

        favoritesCategory.addEventListener("click", function() {
            selectLibraryCategory("favorites", favoritesCategory);
        });

        wishlistCategory.addEventListener("click", function() {
            selectLibraryCategory("wishlist", wishlistCategory);
        });

        completedGamesCategory.addEventListener("click", function() {
            selectLibraryCategory("completed", completedGamesCategory);
        });
    }
}

initializeLibraryCategories();