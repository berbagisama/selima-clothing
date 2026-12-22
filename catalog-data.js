const catalogGroups = [
  { category: 'women', subcategory: 'tops', label: 'Baju', query: 'women fashion shirt', items: [
    ['Blus Linen Santai', 369000], ['Kemeja Katun Klasik', 329000], ['Atasan Rajut Lembut', 349000], ['Blus Satin Mutiara', 429000], ['Kaos Basic Premium', 199000], ['Tunik Motif Bunga', 389000], ['Kemeja Oversize', 359000], ['Blus Kerah Peter Pan', 319000], ['Atasan Peplum', 379000], ['Cardigan Crop', 449000],
  ]},
  { category: 'women', subcategory: 'bottoms', label: 'Celana & rok', query: 'women fashion trousers skirt', items: [
    ['Celana Wide Leg', 479000], ['Rok Midi Plisket', 399000], ['Celana Linen Lurus', 429000], ['Rok A-Line Klasik', 369000], ['Celana Jeans High Rise', 499000], ['Celana Kulot Santai', 389000], ['Rok Denim Midi', 419000], ['Celana Tailored', 459000], ['Shorts Linen', 299000], ['Legging Aktif', 259000],
  ]},
  { category: 'women', subcategory: 'underwear', label: 'Pakaian dalam', query: 'women underwear flatlay', items: [
    ['Bralette Katun', 189000], ['Bra Seamless Harian', 219000], ['Bralette Renda Lembut', 239000], ['Tanktop Dalam', 149000], ['Celana Dalam Boyshort', 99000], ['Celana Dalam High Waist', 119000], ['Set Pakaian Dalam Basic', 279000], ['Bra Sport Ringan', 229000], ['Kamisol Satin', 269000], ['Celana Dalam Katun Isi 3', 159000],
  ]},
  { category: 'women', subcategory: 'socks', label: 'Kaos kaki', query: 'women socks fashion', items: [
    ['Kaos Kaki Ankle Putih', 39000], ['Kaos Kaki Rib Pastel', 49000], ['Kaos Kaki Crew Sport', 59000], ['Kaos Kaki Motif Bunga', 55000], ['Kaos Kaki Invisible', 35000], ['Kaos Kaki Hangat', 69000], ['Kaos Kaki Garis Klasik', 49000], ['Kaos Kaki Ballet', 45000], ['Set Kaos Kaki Netral', 99000], ['Kaos Kaki Polkadot', 52000],
  ]},
  { category: 'men', subcategory: 'tops', label: 'Baju', query: 'men fashion shirt', items: [
    ['Kemeja Oxford', 429000], ['Kaos Katun Premium', 199000], ['Polo Shirt Klasik', 349000], ['Kemeja Linen Santai', 449000], ['Overshirt Kanvas', 529000], ['Sweater Crewneck', 499000], ['Hoodie Minimalis', 559000], ['Kemeja Flanel', 469000], ['Kaos Henley', 259000], ['Jaket Bomber Ringan', 699000],
  ]},
  { category: 'men', subcategory: 'bottoms', label: 'Celana', query: 'men fashion trousers pants', items: [
    ['Celana Chino Slim', 469000], ['Jeans Straight Fit', 529000], ['Celana Linen Santai', 429000], ['Celana Jogger Katun', 359000], ['Celana Tailored', 599000], ['Celana Cargo Ringan', 489000], ['Celana Pendek Chino', 289000], ['Celana Trekking', 449000], ['Jeans Relaxed Fit', 549000], ['Celana Training', 329000],
  ]},
  { category: 'men', subcategory: 'underwear', label: 'Pakaian dalam', query: 'men underwear flatlay', items: [
    ['Boxer Katun Klasik', 99000], ['Brief Seamless', 89000], ['Boxer Brief Sport', 119000], ['Celana Dalam Katun Isi 3', 229000], ['Boxer Motif Garis', 109000], ['Brief Microfiber', 99000], ['Boxer Longgar Santai', 129000], ['Trunk Basic', 105000], ['Boxer Premium Modal', 149000], ['Paket Boxer Harian', 279000],
  ]},
  { category: 'men', subcategory: 'socks', label: 'Kaos kaki', query: 'men socks fashion', items: [
    ['Kaos Kaki Crew Hitam', 49000], ['Kaos Kaki Ankle Sport', 45000], ['Kaos Kaki Formal', 59000], ['Kaos Kaki Garis', 52000], ['Kaos Kaki Invisible', 39000], ['Kaos Kaki Rib Klasik', 55000], ['Kaos Kaki Hiking', 79000], ['Set Kaos Kaki Netral', 129000], ['Kaos Kaki Argyle', 65000], ['Kaos Kaki Santai', 49000],
  ]},
  { category: 'accessories', subcategory: 'bags', label: 'Tas', query: 'fashion bags handbag', items: [
    ['Tote Kanvas Harian', 189000], ['Tas Selempang Mini', 329000], ['Tas Bahu Minimalis', 359000], ['Ransel City', 429000], ['Clutch Malam', 279000], ['Tas Pinggang Compact', 249000], ['Tas Laptop Urban', 499000], ['Pouch Serbaguna', 129000], ['Tas Bucket Lembut', 389000], ['Dompet Kartu Kulit', 169000],
  ]},
  { category: 'accessories', subcategory: 'jewelry', label: 'Perhiasan', query: 'fashion jewelry earrings necklace', items: [
    ['Anting Hoop Emas', 159000], ['Kalung Pendant Mini', 189000], ['Gelang Rantai Tipis', 149000], ['Cincin Minimalis', 129000], ['Anting Stud Mutiara', 139000], ['Kalung Layered', 229000], ['Gelang Manik Natural', 119000], ['Cincin Signet', 179000], ['Anting Drop Elegan', 169000], ['Bros Bunga Klasik', 99000],
  ]},
  { category: 'accessories', subcategory: 'hats', label: 'Topi', query: 'fashion hats cap', items: [
    ['Topi Baseball Klasik', 179000], ['Bucket Hat Kanvas', 199000], ['Topi Beanie Rajut', 159000], ['Topi Fedora Santai', 249000], ['Topi Visor Sport', 139000], ['Topi Trucker', 169000], ['Bucket Hat Motif', 219000], ['Topi Newsboy', 239000], ['Beanie Rib Hangat', 149000], ['Topi Pantai Lebar', 229000],
  ]},
  { category: 'accessories', subcategory: 'eyewear', label: 'Kacamata', query: 'fashion sunglasses eyewear', items: [
    ['Kacamata Klasik', 249000], ['Sunglasses Cat Eye', 279000], ['Sunglasses Aviator', 299000], ['Kacamata Bulat Retro', 259000], ['Sunglasses Oversize', 319000], ['Kacamata Frame Bening', 229000], ['Sunglasses Sport', 289000], ['Kacamata Geometris', 269000], ['Sunglasses Vintage', 309000], ['Kacamata Blue Light', 239000],
  ]},
  { category: 'accessories', subcategory: 'belts-scarves', label: 'Ikat pinggang & syal', query: 'fashion belt scarf', items: [
    ['Ikat Pinggang Klasik', 219000], ['Syal Motif Sutra', 199000], ['Ikat Pinggang Anyam', 189000], ['Syal Polos Lembut', 179000], ['Ikat Pinggang Reversible', 269000], ['Syal Leher Pattern', 189000], ['Ikat Pinggang Kanvas', 149000], ['Syal Kotak Klasik', 219000], ['Ikat Pinggang Slim', 169000], ['Scarf Ring Elegan', 129000],
  ]},
];

const selimaProducts = catalogGroups.flatMap((group, groupIndex) => group.items.map(([name, price], itemIndex) => {
  const number = groupIndex * 10 + itemIndex + 1;
  const id = `${group.category}-${group.subcategory}-${itemIndex + 1}`;
  const photoLock = 1000 + number;
  const keywords = encodeURIComponent(group.query);
  return {
    id, name, category: group.category, subcategory: group.subcategory,
    subcategoryLabel: group.label, price, imageSeed: photoLock,
    image: `https://loremflickr.com/720/900/${keywords}?lock=${photoLock}`,
    alt: `${name} — foto produk Selima`, badge: number % 13 === 0 ? 'Baru' : '',
  };
}));

window.selimaProducts = selimaProducts;
