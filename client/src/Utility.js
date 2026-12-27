export function titleCase(name){
        return name
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

export const tabsText = {
        'Women': 'women',
        'Men': 'men',
        'New Born': 'newBorn',
        'Gold': 'gold',
        'Silver': 'silver'
}

export function openWhatsApp(message, number ) {
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

export function generateProductMessage(product, isProduct) {

    const productUrl =
        `${window.location.origin}/${isProduct ? 'product' : 'bar'}/${product.id}`;

    return `
Assalam-o-Alaikum!
I would like to inquire about this product:

Product: ${product.name}
Product Code: ${product.code}
${isProduct ? 
`Collection: ${product.gender}
Category: ${product.category}\n`:
 ''
}
Product Link: ${productUrl}

Please share further details.

Thank you!
Alam Jewelers`;
}

export function generateCartMessage(items) {

    const productDetails = items.map((item, index) => {

        const isBar = !item.gender;

        const url = `${window.location.origin}/${isBar ? 'bar' : 'product'}/${item.id}`;

        return `
${index + 1}. ${item.name}
Product Code: ${item.code}
${isBar ? '' : `Collection: ${item.gender}
Category: ${item.category}\n`}
Product Link: ${url}`;

    }).join('\n\n');

    return `Assalam-o-Alaikum!

I would like to inquire about the following products:

${productDetails}

Please share further details about their availability and ordering.

Thank you!
Alam Jewelers`;
}
