items = document.getElementById('itemHolder')
toAppendItem = document.getElementById('userItem')
toAppendCost = document.getElementById('useritemprice')
localKey = 'items'
appendedItems = []

function renderItems() {
    items.innerHTML = null

    for (const [idx, item] of Object.entries(appendedItems)) {
        const itemContainer = document.createElement('div')
        itemContainer.style.marginBottom = "10px"

        const itemLabel = document.createElement('p')
        itemLabel.style.marginRight = '10px'
        itemLabel.style.display = 'inline'
        const price = parseFloat(item.price).toFixed(2)
        itemLabel.textContent = `${item.name} - £${price}`

        const deleteButton = document.createElement('button')
        deleteButton.onclick = () => deleteItems(idx)
        deleteButton.textContent = 'delete'

        itemContainer.appendChild(itemLabel)
        itemContainer.appendChild(deleteButton)
        items.appendChild(itemContainer)
    }
}

function saveItems() {
    localStorage.setItem(localKey, JSON.stringify(appendedItems))
}

function loadItems() {
    const itemsToLoad = localStorage.getItem(localKey)
    if (itemsToLoad) {
        try {
            const parsed = JSON.parse(itemsToLoad)
            appendedItems = parsed.map(item => {
                // convert old string entries to objects
                if (typeof item === 'string') return { name: item, price: '0.00' }
                return item
            })
        } catch {
            appendedItems = []
        }
        renderItems()
    }
}

function addItem() {
    const value = toAppendItem.value.trim()
    const cost = toAppendCost.value.trim()

    if (!value || !cost || isNaN(cost)) {
        alert('Item and valid price are required')
        return
    }

    appendedItems.push({
        name: value,
        price: parseFloat(cost).toFixed(2)
    })

    renderItems()
    toAppendItem.value = ''
    toAppendCost.value = ''
    saveItems()
}

function deleteItems(idx) {
    appendedItems.splice(idx, 1)
    renderItems()
    saveItems()
}

document.addEventListener('DOMContentLoaded', loadItems)
