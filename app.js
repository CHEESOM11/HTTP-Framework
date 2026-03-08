const shopping_framework = require ('./shopping_framework');
const {readItems,saveItems} = require ('./items')
const {HOSTNAME, PORT} = require('./shopping_framework');


const app = shopping_framework();



// Get all items
app.get('/v1/items', (req, res) => {
    const items = readItems();
    res.json({message: "success", items: items});
});

// Get item by ID
app.get('/v1/items/:itemId', (req, res) => {
    const items = readItems();
    const idToFind = req.params.itemId;
    const item = items.find(item => item.id === idToFind);
    if (item) {
        res.json({message: "success", item: item});
    } else {
        res.status(404).json({message: "Item not found"});
    }
});



// Create a new item
app.post('/v1/items', (req, res) => {
    const items = readItems();

    const newItem = {
        name: req.body.name,
        price: req.body.price,
        size: req.body.size,
        id: Date.now().toString(),
    };

    items.push(newItem);
    saveItems(items);

    res.status(201).json(newItem);
});


// Delete an item by ID
app.delete('/v1/items/:itemId', (req, res) => {
    const items = readItems();

    const idToDelete = req.params.itemId;
    const updatedItems = items.filter(item => item.id !== idToDelete);
    
    saveItems(updatedItems)    
    res.json({message: "Item deleted successfully" , items: updatedItems});
});






// use constants from framework or environment variables
const host = process.env.HOSTNAME || HOSTNAME;
const port = process.env.PORT || PORT;

app.listen(port, host, () => {
    console.log(`Server loaded successfully on http://${HOSTNAME}:${PORT}`);
}).on('error', err => {
    console.error('Server failed to start:', err.message);
});


