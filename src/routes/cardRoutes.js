const express = require("express");

const { getCards, sortCards, isValidRank, isValidSuit, filterCards, isValidCard } = require("../services/cardService");

const router = express.Router();

// GET /cards - Retrieve all cards 

router.get('/', (req, res) => {
    const { suit, rank, sortBy = 'suit', order = 'asc' } = req.query;
    let result = getCards();

    // Validate suit
    if (suit !== undefined && !isValidSuit(suit)) {
        return res.status(400).json({
            error: "Invalid suit value"
        });
    }

    // Validate rank
    if (rank !== undefined && !isValidRank(rank)) {
        return res.status(400).json({
            error: "Invalid rank value"
        });
    }

    if (!['suit', 'rank'].includes(sortBy)) {
        return res.status(400).json({
            error: "Invalid sortBy parameter. Must be 'suit' or 'rank'."
        });
    }

    if (!['asc', 'desc'].includes(order)) {
        return res.status(400).json({
            error: "Invalid order parameter. Must be 'asc' or 'desc'."
        });
    }

    //apply filters
    result = filterCards(result, suit, rank);


    if (sortBy) {
        result = sortCards(result, sortBy, order);
        return res.status(200).json(result);
    }
});

router.post('/sort', (req, res) => {
    const { cards, sortBy = 'suit', order = 'asc' } = req.body || {};

    // Validate cards array
    if (!Array.isArray(cards)) {
        return res.status(400).json({
            error: "Cards must be an array"
        });
    }

    // Validate sorting field
    if (!["suit", "rank"].includes(sortBy)) {
        return res.status(400).json({
            error: "Invalid sortBy value"
        });
    }

    // Validate sorting order
    if (!["asc", "desc"].includes(order)) {
        return res.status(400).json({
            error: "Invalid order value"
        });
    }


    // validate individual cards
    if (!cards.every(card => isValidCard(card))) {
        return res.status(400).json({
            error: "one or more cards are invalid. Each card must have a valid suit and rank."
        });
    }

    const sortedCards = sortCards(cards, sortBy, order);

    return res.status(200).json(sortedCards);
});

module.exports = router;