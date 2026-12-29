export const displayGenderText = {
    'women': 'Women',
    'men': 'Men',
    'newBorn': 'New Born'
}

export const storeGenderText = {
    'Women': 'women',
    'Men': 'men',
    'New Born': 'newBorn'
}

export const displayAvailabilityText = {
    'in_stock': 'In Stock',
    'made_to_order': 'Made To Order',
    'out_of_stock': 'Out Of Stock!'
}

export const storeAvailabilityText = {
    'In Stock': 'in_stock',
    'Made To Order': 'made_to_order',
    'Out Of Stock!': 'out_of_stock'
}

export const formatPKR = (price) =>
    new Intl.NumberFormat('en-PK', {
        style: 'currency',
        currency: 'PKR',
        maximumFractionDigits: 2
    }).format(price)

export const formatUSD = (price) =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 2
    }).format(price);

export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-PK', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    })
}

