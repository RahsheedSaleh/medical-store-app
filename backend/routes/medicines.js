const express = require('express');
const fs = require('fs');
const router = express.Router();

const filePath = './data/medicines.json';

// GET all
router.get('/', (req, res) => {
    const data = JSON.parse(fs.readFileSync(filePath));
    res.json(data);
});

// DELETE
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    let data = JSON.parse(fs.readFileSync(filePath));

    data = data.filter(m => m.id !== id);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    res.json({ message: 'Deleted successfully' });
});

// ADD medicine
router.post('/', (req, res) => {
    const { name, company, type, price, qty } = req.body;

    if (!name || !company || !type || !price || !qty) {
        return res.status(400).json({ message: 'All fields required' });
    }

    let data = JSON.parse(fs.readFileSync(filePath));

    const newMedicine = {
        id: Date.now(), // simple unique id
        name,
        company,
        type,
        price,
        qty
    };

    data.push(newMedicine);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    res.status(201).json({ message: 'Medicine added', medicine: newMedicine });
});

// UPDATE medicine
router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const { name, company, type, price, qty } = req.body;

    let data = JSON.parse(fs.readFileSync(filePath));

    const index = data.findIndex(m => m.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'Medicine not found' });
    }

    data[index] = { id, name, company, type, price, qty };

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    res.json({ message: 'Medicine updated' });
});


module.exports = router;
