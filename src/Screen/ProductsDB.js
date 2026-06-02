export let products = [
  { id: '1', nombre: 'Base Líquida', precio: 85000, stock: 30, categoria: 'Base', imagen: 'https://cdn.shopify.com/s/files/1/0314/1143/7703/products/Foundation-160C-SKU_6c79b1ff-719e-48b1-a005-7dde2069fee4.jpg?v=1666325564' },
  { id: '2', nombre: 'Primer Hidratante', precio: 65000, stock: 28, categoria: 'Base', imagen: 'https://www.rarebeauty.com/cdn/shop/products/Pore-Primer-SKU.jpg?v=1762270689' },
  { id: '3', nombre: 'Sombras Nude', precio: 65000, stock: 20, categoria: 'Ojos', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/187034-800-800?v=637564381523830000&width=800&height=800&aspect=true' },
  { id: '4', nombre: 'Delineador Negro', precio: 35000, stock: 40, categoria: 'Ojos', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/227042-800-800?v=639062988500370000&width=800&height=800&aspect=true' },
  { id: '5', nombre: 'Mini Paleta de Sombras', precio: 65000, stock: 20, categoria: 'Ojos', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/230571-800-800?v=639135009809530000&width=800&height=800&aspect=true' },
  { id: '6', nombre: 'Rubor Rosa', precio: 55000, stock: 15, categoria: 'Rostro', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/205834-800-800?v=638580500134400000&width=800&height=800&aspect=true' },
  { id: '7', nombre: 'Iluminador', precio: 70000, stock: 25, categoria: 'Rostro', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/230069-800-800?v=639131591113700000&width=800&height=800&aspect=true' },
  { id: '8', nombre: 'Iluminador Dorado', precio: 70000, stock: 25, categoria: 'Rostro', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/201507-800-800?v=638961719290200000&width=800&height=800&aspect=true' },
  { id: '9', nombre: 'Contorno en Polvo', precio: 60000, stock: 18, categoria: 'Rostro', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/186804-800-800?v=637555006395570000&width=800&height=800&aspect=true' },
  { id: '10', nombre: 'Corrector Líquido', precio: 50000, stock: 35, categoria: 'Rostro', imagen: 'https://www.rarebeauty.com/cdn/shop/products/positive-light-under-eye-brightener-light-1440x1952.jpg?v=1762283713' },
  { id: '11', nombre: 'Polvo Fijador', precio: 48000, stock: 22, categoria: 'Rostro', imagen: 'https://www.rarebeauty.com/cdn/shop/products/Setting-Powder-Light-SKU.jpg?v=1762276083' },
  { id: '12', nombre: 'Bronceador Natural', precio: 72000, stock: 12, categoria: 'Rostro', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/218745-800-800?v=638796075194470000&width=800&height=800&aspect=true' },
  { id: '13', nombre: 'Blush Melocotón', precio: 52000, stock: 20, categoria: 'Rostro', imagen: 'https://s1.ppllstatics.com/mujerhoy/www/multimedia/2026/03/10/soft-pop-plumping-blus-veil-makeup-by-mario-U24057235232yxg-650x650@Mujer%20Hoy.jpg' },
  { id: '14', nombre: 'Setting Spray', precio: 55000, stock: 30, categoria: 'Rostro', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/204836/773602710683_1.png?v=638520763209400000' },
  { id: '15', nombre: 'Highlight en Crema', precio: 68000, stock: 16, categoria: 'Rostro', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/193722-800-800?v=638748271202370000&width=800&height=800&aspect=true' },
  { id: '16', nombre: 'Polvo Translúcido', precio: 45000, stock: 25, categoria: 'Rostro', imagen: 'https://palatsi.com.co/cdn/shop/files/polvo-suelto-traslucido-_101-20g.-2_1024x.webp?v=1773687520' },
  { id: '17', nombre: 'Polvos Sueltos', precio: 35000, stock: 40, categoria: 'Rostro', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/224354-800-800?v=638956400479770000&width=800&height=800&aspect=true' },
  { id: '18', nombre: 'Kit Ojos Stroke', precio: 55000, stock: 15, categoria: 'Ojos', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/229821-800-800?v=639120579663830000&width=800&height=800&aspect=true' },
  { id: '19', nombre: 'Kind Words Labial Mate', precio: 89000, stock: 50, categoria: 'Labios', imagen: 'https://http2.mlstatic.com/D_NQ_NP_961111-MLU75098167236_032024-O.webp' },
  { id: '20', nombre: 'Soft Pinch Lip Oil', precio: 95000, stock: 40, categoria: 'Labios', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/230764-800-800?v=639136020825130000&width=800&height=800&aspect=true' },
  { id: '21', nombre: 'Delineador de Labios', precio: 75000, stock: 35, categoria: 'Labios', imagen: 'https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/rim/rim23712/y/2.jpg' },
  { id: '22', nombre: 'Balsamo Lip Soufflé', precio: 82000, stock: 28, categoria: 'Labios', imagen: 'https://http2.mlstatic.com/D_Q_NP_907460-MLU73696752543_122023-O.webp' },
  { id: '23', nombre: 'Gloss Positive Light', precio: 78000, stock: 33, categoria: 'Labios', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/230529-800-800?v=639131813431830000&width=800&height=800&aspect=true' },
  { id: '24', nombre: 'Stay Vulnerable Lip', precio: 85000, stock: 20, categoria: 'Labios', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/217609-800-800?v=638773880494570000&width=800&height=800&aspect=true' },
  { id: '25', nombre: 'Kind Words Lip Liner', precio: 72000, stock: 18, categoria: 'Labios', imagen: 'https://blushbar.vtexassets.com/arquivos/ids/215327-800-800?v=638773336607500000&width=800&height=800&aspect=true' },
  { id: '26', nombre: 'Sérum Vitamina C', precio: 95000, stock: 40, categoria: 'Cuidado', imagen: 'https://belcorpcolombia.vtexassets.com/arquivos/ids/1108221-800-800?v=639101426857400000&width=800&height=800&aspect=true' },
  { id: '27', nombre: 'Crema Hidratante Facial', precio: 88000, stock: 35, categoria: 'Cuidado', imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj-dtJYp5hXb0MAg8Fa45TD3syxf6wUSoViw&s' },
  { id: '28', nombre: 'Protector Solar FPS 50', precio: 75000, stock: 22, categoria: 'Cuidado', imagen: 'https://laskin.com.co/cdn/shop/products/sun-fluido-facial-antiedad-fps-50-50ml-eucerin-r-laskin-34731432804652.jpg?v=1704935334' },
  { id: '29', nombre: 'Tónico Facial Rosas', precio: 65000, stock: 45, categoria: 'Cuidado', imagen: 'https://samycosmetics.vtexassets.com/arquivos/ids/157613/GENTLE-TONING-LOTION-WITH-ROSE-WATER-ALL-SKIN-TYPES-500ML-PRODUCT-NO-SHADOW.jpg?v=638385297897330000' },
  { id: '30', nombre: 'Mascarilla Purificante', precio: 55000, stock: 28, categoria: 'Cuidado', imagen: 'https://e01-phantom-elmundo.uecdn.es/ad227a79acbf09e1b4387591af6a9267/resize/828/f/jpg/assets/multimedia/imagenes/2022/01/04/16413121557051.jpg' },
  { id: '31', nombre: 'Aceite Facial Nutritivo', precio: 98000, stock: 15, categoria: 'Cuidado', imagen: 'https://befeelosophy.com/wp-content/uploads/2020/06/supperfood-nutritive-face-oil.jpg' },
  { id: '32', nombre: 'Contorno de Ojos', precio: 85000, stock: 20, categoria: 'Cuidado', imagen: 'https://sesderma.com.co/wp-content/uploads/2020/03/RETIAGE-CONTORNO-CERAMICO.jpg' },
];

export const updateProduct = (id, newData) => {
  products = products.map(p => p.id === id ? { ...p, ...newData } : p);
  return true;
};

export const deleteProduct = (id) => {
  products = products.filter(p => p.id !== id);
  return true;
};

export const addProduct = (product) => {
  const newProduct = { ...product, id: Date.now().toString() };
  products.push(newProduct);
  return true;
};