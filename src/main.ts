// Tablica produktów
const products = [
  { id: 1, name: 'Laptop' },
  { id: 2, name: 'Smartfon' },
  { id: 3, name: 'Klawiatura' },
  { id: 4, name: 'Monitor' },
  { id: 5, name: 'Konsola' },
];

// Tablica stanów magazynowych
const stock = [
  { productId: 3, location: 'Magazyn B', quantity: 7 },
  { productId: 1, location: 'Magazyn C', quantity: 3 },
  { productId: 2, location: 'Magazyn D', quantity: 18 },
  { productId: 1, location: 'Magazyn A', quantity: 15 },
  { productId: 4, location: 'Magazyn B', quantity: 22 },
  { productId: 3, location: 'Magazyn A', quantity: 4 },
  { productId: 2, location: 'Magazyn C', quantity: 9 },
  { productId: 5, location: 'Magazyn E', quantity: 30 },
  { productId: 4, location: 'Magazyn A', quantity: 11 },
  { productId: 5, location: 'Magazyn B', quantity: 6 },
  { productId: 2, location: 'Magazyn A', quantity: 20 },
  { productId: 3, location: 'Magazyn D', quantity: 12 },
];

// function setProductStockByLocation(products: any, stock: any) {
//   return stock.reduce((acc: any, curr: any) => {
//     console.log('typeof acc: ', typeof acc);
//     let product = acc.find(
//       (item: any) => item.name === products.curr.productId.name
//     );

//     // jeśli obiket z daną nazwą nie istnieje to go stwórz
//     if (!product) {
//       product = {
//         name: products.curr.productId.name,
//         magazineData: [],
//       };
//       acc.push(product);
//     }

//     product.magazineData.push({
//       location: curr.location,
//       quantity: curr.quantity,
//     });

//     return acc;
//   }, [] as any);
// }

function setProductStockByLocation(products, stock) {
  // mapa produktów po id → łatwe i szybkie wyszukiwanie
  const productMap = Object.fromEntries(
    products.map((p) => [p.id, { name: p.name, magazineData: [] }])
  );

  // przechodzimy po stanach magazynowych
  stock.forEach((curr) => {
    const product = productMap[curr.productId];

    // jeśli w stock pojawi się productId, którego nie ma w products – można np. zignorować:
    if (!product) return; // albo: throw new Error(...)

    product.magazineData.push({
      location: curr.location,
      quantity: curr.quantity,
    });
  });

  // zwracamy tylko te produkty, które mają jakieś dane magazynowe
  return Object.values(productMap).filter((p) => p.magazineData.length > 0);
}

console.log(setProductStockByLocation(products, stock));

// [
//   {
//     name: 'laptop',
//     magazineData: [
//       { location: 'Magazyn A', quantity: 22 },
//       { location: 'Magazyn B', quantity: 10 },
//     ],
//   },
//   {
//     name: 'smartfon',
//     magazineData: [
//       { location: 'Magazyn A', quantity: 22 },
//       { location: 'Magazyn B', quantity: 10 },
//     ],
//   },
// ];
