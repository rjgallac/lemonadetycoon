// Game State
const game = {
    budget: 50,
    lemons: 0,
    sugar: 0,
    cups: 0,
    lemonade: 0,
    pricePerCup: 1,
    month: 1
};

// Prices for supplies
const prices = {
    lemon: 1,
    sugar: 0.5,
    cup: 0.2
};

// Buy supplies
function buySupply(type, quantity) {
    const cost = prices[type] * quantity;
    if (game.budget >= cost) {
        game[type + (type === 'sugar' ? '' : 's')] += quantity;
        game.budget -= cost;
    }
}

// Make lemonade (1 lemon + 1 sugar + 1 cup = 1 lemonade)
function makeLemonade(quantity) {
    const possible = Math.min(game.lemons, game.sugar, game.cups, quantity);
    game.lemons -= possible;
    game.sugar -= possible;
    game.cups -= possible;
    game.lemonade += possible;
}

// Set price per cup
function setPrice(price) {
    game.pricePerCup = price;
}

// Progress month and sell lemonade
function progressMonth() {
    // Demand decreases as price increases
    const baseDemand = Math.floor(Math.random() * 30) + 20; // 20-49 customers
    const demand = Math.max(0, Math.floor(baseDemand * (2 - game.pricePerCup / 2)));
    const cupsSold = Math.min(game.lemonade, demand);
    const revenue = cupsSold * game.pricePerCup;
    game.budget += revenue;
    game.lemonade -= cupsSold;
    game.month += 1;
}

// Track sales history
const salesHistory = [];

// Record a sale for the month
function recordSale({ month, sold, revenue, profit, balance }) {
    salesHistory.push({ month, sold, revenue, profit, balance });
}

// Export for use in HTML
window.salesHistory = salesHistory;
window.recordSale = recordSale;
window.prices = prices; // Export prices for use in UI if needed

// Example: Hook these functions to your UI buttons/inputs