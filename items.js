const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data/items.json");

// To read items
function readItems() {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
}

// To write items
function saveItems(items) {
    fs.writeFileSync(filePath,JSON.stringify(items, null ,2));
}

module.exports = {
    readItems,
    saveItems
};