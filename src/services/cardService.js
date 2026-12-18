const cards = require("../data/cards");

const suitOrder = {
    Clubs: 0,
    Diamonds: 1,
    Hearts: 2,
    Spades: 3
};

const rankOrder = {
    "2": 2,
    "3": 3,
    "4": 4,
    "5": 5,
    "6": 6,
    "7": 7,
    "8": 8,
    "9": 9,
    "10": 10,
    J: 11,
    Q: 12,
    K: 13,
    A: 14
};

function getCards() {
    return [...cards];
}

function sortCards(
    cardList,
    sortBy = "suit",
    order = "asc"
) {
    const direction = order === "desc" ? -1 : 1;

    return [...cardList].sort((a, b) => {
        const suitDiff =
            suitOrder[a.suit] - suitOrder[b.suit];

        const rankDiff =
            rankOrder[a.rank] - rankOrder[b.rank];

        if (sortBy === "rank") {
            return (rankDiff || suitDiff) * direction;
        }

        return (suitDiff || rankDiff) * direction;
    });
}

function filterCards(cardList, suit, rank) {
    return cardList.filter(card => {
        const matchesSuit = !suit || card.suit === suit;
        const matchesRank = !rank || card.rank === rank;

        return matchesSuit && matchesRank;
    });
}

function isValidSuit(suit) {
    return (
        typeof suit === "string" &&
        Object.hasOwn(suitOrder, suit)
    );
}

function isValidRank(rank) {
    return (
        typeof rank === "string" &&
        Object.hasOwn(rankOrder, rank)
    );
}

function isValidCard(card) {
    return (
        card !== null &&
        typeof card === "object" &&
        !Array.isArray(card) &&
        isValidSuit(card.suit) &&
        isValidRank(card.rank)
    );
}

module.exports = {
    getCards,
    sortCards,
    filterCards,
    isValidSuit,
    isValidRank,
    isValidCard
};