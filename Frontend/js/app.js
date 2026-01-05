const API_URL = 'http://localhost:3000/api/medicines';

function loadMedicines() {
    fetch(API_URL)
    .then(res => res.json())
    .then(data => {
        const tbody = document.getElementById('medicineTable');
        tbody.innerHTML = '';

        data.forEach((med, index) => {
            tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${med.name}</td>
                <td>${med.company}</td>
                <td>${med.price}</td>
                <td>${med.qty}</td>
                <td>
                    <span class="badge ${getTypeClass(med.type)}">
                        ${med.type}
                    </span>
                </td>
                <td>
                    <img src="image/seeicon.png"
                         style="width:26px;height:26px;cursor:pointer"
                         onclick="viewMedicine('${med.name}','${med.company}','${med.type}',${med.price},${med.qty})">
                    
                    <img src="image/rotateArrow.png"
                        style="width:29px;height:29px;cursor:pointer"
                        onclick="openEditModal(${med.id},'${med.name}','${med.company}','${med.type}',${med.price},${med.qty})">

                    <img src="image/backspace.png"
                         style="width:25px;height:25px;cursor:pointer"
                         onclick="openDeleteModal(${med.id})"
>
                </td>
            </tr>`;
        });
    })
    .catch(err => console.error(err));
}


// Type ke hisaab se badge color
function getTypeClass(type) {
    if (type === 'Tablet') return 'bg-primary';
    if (type === 'Syrup') return 'bg-success';
    if (type === 'Injection') return 'bg-danger';
    if (type === 'Sachet') return 'bg-warning text-dark';
    return 'bg-secondary';
}

// Open Add Modal:
function openAddModal() {
    new bootstrap.Modal(
        document.getElementById('addModal')
    ).show();
}
// Add Medicine:
function addMedicine() {
    const data = {
        name: document.getElementById('addName').value,
        company: document.getElementById('addCompany').value,
        type: document.getElementById('addType').value,
        price: Number(document.getElementById('addPrice').value),
        qty: Number(document.getElementById('addQty').value)
    };

    fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(() => {
        bootstrap.Modal.getInstance(
            document.getElementById('addModal')
        ).hide();

        loadMedicines(); // table refresh
    });
}




// View Medicine:
function viewMedicine(name, company, type, price, qty) {
    document.getElementById('vName').innerText = name;
    document.getElementById('vCompany').innerText = company;
    document.getElementById('vType').innerText = type;
    document.getElementById('vPrice').innerText = price;
    document.getElementById('vQty').innerText = qty;

    new bootstrap.Modal(
        document.getElementById('viewModal')
    ).show();
}


// Update Medicine:
function updateMedicine() {
    const id = document.getElementById('editId').value;

    const updatedData = {
        name: document.getElementById('editName').value,
        company: document.getElementById('editCompany').value,
        type: document.getElementById('editType').value,
        price: Number(document.getElementById('editPrice').value),
        qty: Number(document.getElementById('editQty').value)
    };

    fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
    })
    .then(res => res.json())
    .then(() => {
        bootstrap.Modal.getInstance(
            document.getElementById('editModal')
        ).hide();

        loadMedicines(); // table refresh
    });
}

function openEditModal(id, name, company, type, price, qty) {
    document.getElementById('editId').value = id;
    document.getElementById('editName').value = name;
    document.getElementById('editCompany').value = company;
    document.getElementById('editType').value = type;
    document.getElementById('editPrice').value = price;
    document.getElementById('editQty').value = qty;

    new bootstrap.Modal(document.getElementById('editModal')).show();
}


// DELETE Medicine:
function openDeleteModal(id) {
    deleteId = id;
    new bootstrap.Modal(
        document.getElementById('deleteModal')
    ).show();
}
let deleteId = null;

// Confirm Delete
function confirmDelete() {
    if (!deleteId) return;

    fetch(`${API_URL}/${deleteId}`, {
        method: 'DELETE'
    })
    .then(res => res.json())
    .then(() => {
        bootstrap.Modal.getInstance(
            document.getElementById('deleteModal')
        ).hide();

        deleteId = null;
        loadMedicines(); // refresh table
    });
}


// Page load par auto call
document.addEventListener('DOMContentLoaded', loadMedicines);
