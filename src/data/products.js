import { shippingTimes } from './shipping.js'

export const products = [
  // TOPS (4 products)
  {
    id: 1,
    name: "Red Match Day Rugby Football Graphic Thermal Knitting Top",
    description: "Lightweight and breathable, this sheer ribbed croptop in a versatile nude shade is perfect for layering or wearing alone on warm Nairobi days.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2025/08/28/03/e9f529d4-adb3-4c39-8d97-b9ae6d4e8aa5.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/28/03/5e29468f-19e0-4211-a7f3-b15d6d1f178f.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/28/03/422b8e9d-0ad5-4b2c-80d8-4b4381686a9e.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/28/03/d6a1b8ce-777d-4605-9579-0d3dfb154688.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v1-1', color: 'Red', sizes: 'S,M,L,XL', prices: [15, 17, 18, 20], stocks: [15, 12, 8, 6], imageIndex: 0 },
    ],
    shippingTime: shippingTimes,
    category: "Tops",
    gender: "female",
    rating: 4.8
  },
  {
    id: 2,
    name: "Half Turtleneck Gauzy Stitching T-shirt Top",
    description: "Breathable and stylish, this half-turtleneck gauzy stitching t-shirt top is perfect for layering or wearing alone on warm Nairobi days.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/e9344dd2-e367-4725-a7da-4a71057e8a04.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/f0fd7906-be85-49ec-882c-9f2e23b33380.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/d1045b2e-9259-4565-a596-0f33ec37ecee.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/c45e3d16-6b68-4688-8c6a-5618cb56be16.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/8032873f-12d2-4ba5-8ab4-9d5bea591129.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/e9d7a684-25b2-435b-97bf-63b78365ee9a.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/8e153aec-de83-4493-a502-bb3925d2127a.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/870d24c4-a182-4166-857a-c204a5eaaffa.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v2-1', color: 'Brown', sizes: 'S,M,L,XL', prices: [16.55, 17.78, 18.00, 18.77], stocks: [14, 10, 8, 6], imageIndex: 0 },
      { id: 'v2-2', color: 'Black', sizes: 'S,M,L,XL', prices: [16.55, 17.78, 18.00, 18.77], stocks: [14, 10, 8, 6], imageIndex: 1 },
      { id: 'v2-3', color: 'White', sizes: 'S,M,L,XL', prices: [16.55, 17.78, 18.00, 18.77], stocks: [14, 10, 8, 6], imageIndex: 2 },
    ],
    shippingTime: shippingTimes,
    category: "Tops",
    gender: "female",
    rating: 4.7
  },

  // LEATHER JACKETS (4 products)
  {
    id: 5,
    name: "Spring Leather Men's Slim Stand Collar Leather Jacket",
    description: "A men's slim stand collar leather jacket for spring is a versatile, lightweight outerwear piece that usually features premium or faux (PU) leather, zip closures, and tailored lines.",
    images: [
      "https://cf.cjdropshipping.com/1615361116552.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1615361116582.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1615361116580.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1615361116567.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v5-1', color: 'Black', sizes: 'S,M,L,XL,2XL,3XL,4XL', prices: [110,110,110,110,110,110,110,], stocks: [519, 519, 519,110,110,110,110,], imageIndex: 0 },
    ],
    shippingTime: shippingTimes,
    category: "Jackets",
    gender: "male",
    rating: 4.9
  },
  {
    id: 6,
    name: "Trendy Korean Style Cutting Design Leisure Leather Jacket Top",
    description: "The trendy Korean-style leisure leather jacket combines sleek, minimalist tailoring with modern streetwear appeal",
    images: [
      "https://cf.cjdropshipping.com/quick/product/6e97f7a7-4068-433f-8069-9d7ea8440f5c.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/1afd5782-c050-42b1-8cbc-a47c06ec7c4e.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/276a91e4-21ef-4280-a152-f11b35dfa48b.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/178cfd68-d091-4dc0-87d9-1d42500a97a9.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/a55e4728-d037-4998-92cb-7634c0c5b34b.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v6-1', color: 'Black', sizes: 'M,L,XL,2XL', prices: [39.99, 40.21, 40.65, 41], stocks: [4, 6, 6, 6], imageIndex: 0 },
      { id: 'v6-2', color: 'Brown', sizes: 'M,L,XL,2XL', prices: [39.99, 40.21, 40.65, 41], stocks: [4, 6, 6, 6], imageIndex: 3 },
    ],
    shippingTime: shippingTimes,
    category: "Jackets",
    gender: "male",
    rating: 4.8
  },
  {
    id: 7,
    name: "Hooded Jacket With Zipper Pockets Fashion Warm Pu Leather Coat Mens Clothing",
    description: "Men's hooded PU leather jackets combine a rugged aesthetic with casual, everyday comfort. Typically featuring durable, water-resistant faux leather, thick inner linings for warmth, and practical zip-closure pockets, they are a highly versatile wardrobe staple.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2024/10/21/08/fb210ef5-30f3-47a9-871e-4294fe031bfe.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2024/10/21/08/7993256e-d0c7-422c-9e4a-2bff70a97146.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2024/10/21/08/41bbaf1a-00fd-4539-9bb5-0900112973c0.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2024/10/21/08/53452939-51b5-4e7a-9f66-3c4809337f08.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://m.media-amazon.com/images/I/71RU+IaGhiL._AC_SX569_.jpg"
    ],
    variants: [
      { id: 'v7-1', color: 'Black', sizes: 'S,M,L,XL,2XL,3XL,4XL', prices: [90, 94, 96, 98, 100, 102, 104], stocks: [8, 5,3,3,3,3,3], imageIndex: 0 },
      { id: 'v7-2', color: 'Brown', sizes: 'S,M,L,XL,2XL,3XL,4XL', prices: [92, 96, 98, 100, 102, 104, 106], stocks: [8, 5,3,3,3,3,3], imageIndex: 3 },
      { id: 'v7-3', color: 'Coffee', sizes: 'S,M,L,XL,2XL,3XL', prices: [94, 98, 100, 102, 104, 106], stocks: [8, 5,3,3,3,3], imageIndex: 4 }
    ],
    shippingTime: shippingTimes,
    category: "Jackets",
    gender: "male",
    rating: 4.7
  },
  {
    id: 8,
    name: "Retro Textured Motorcycle Clothing Leather Coat For Men Loose Casual Jacket",
    description: "A stylish leather motorcycle jacket with a retro texture, perfect for motorcycle enthusiasts.",
    images: [
      "https://cf.cjdropshipping.com/17198784/2407021053190323000.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17198784/2407021053190324500.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17198784/2407021053190327900.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17198784/2407021053200320800.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17198784/2407021053200324700.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17198784/2407021053200327500.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v8-1', color: 'Black', sizes: 'M,L,XL,2XL,3XL', prices: [64.55, 64.99, 65.24, 65.99, 66.55], stocks: [3, 2,2,2,2], imageIndex: 0 },
    ],
    shippingTime: shippingTimes,
    category: "Jackets",
    gender: "male",
    rating: 5.0
  },

  // DRESSES (7 products)
  {
    id: 9,
    name: "Halter Strapless Dresses For Women Solid Pleated Skirt Summer Beach Sundress",
    description: "A stylish halter strapless dress with a solid pleated skirt and a beachy sundress design.",
    images: [
      "https://cf.cjdropshipping.com/ad9cf1d0-f51f-4f10-9769-8749bf758e46.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/ad9cf1d0-f51f-4f10-9769-8749bf758e46.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/e90057be-df3d-40c1-8039-ebc7fdd995ef.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/7c8ed4fc-92e9-4833-9ca3-f78af779de71.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/62640604-d390-4bb0-9f86-2af6277fed13.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/9b2eb5d0-75ca-45b5-b139-25ae87f4ad93.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/feda5220-a003-4ee2-a924-c84920dda157.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/0d11ac2e-e125-4378-99bf-15952120dcbf.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/42e09b49-24bb-475b-8fee-3d75df6cdca3.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v9-1', color: 'Black', sizes: 'S,M,L,XL,XXL', prices: [30, 30.24, 30.77, 31.22, 31.69], stocks: [7, 5, 5, 5, 5], imageIndex: 1 },
      { id: 'v9-2', color: 'Blue', sizes: 'S,M,L,XL,XXL', prices: [30, 30.24, 30.77, 31.22, 31.69], stocks: [7, 5, 5, 5, 5], imageIndex: 2 },
      { id: 'v9-3', color: 'Burgundy', sizes: 'S,M,L,XL,XXL', prices: [30, 30.24, 30.77, 31.22, 31.69], stocks: [7, 5, 5, 5, 5], imageIndex: 3 },
      { id: 'v9-4', color: 'Chocolate', sizes: 'S,M,L,XL,XXL', prices: [30, 30.24, 30.77, 31.22, 31.69], stocks: [7, 5, 5, 5, 5], imageIndex: 4 },
      { id: 'v9-5', color: 'Green', sizes: 'S,M,L,XL,XXL', prices: [30, 30.24, 30.77, 31.22, 31.69], stocks: [7, 5, 5, 5, 5], imageIndex: 5 },
      { id: 'v9-6', color: 'Navy', sizes: 'S,M,L,XL,XXL', prices: [30, 30.24, 30.77, 31.22, 31.69], stocks: [7, 5, 5, 5, 5], imageIndex: 6 },
      { id: 'v9-7', color: 'Pink', sizes: 'S,M,L,XL,XXL', prices: [30, 30.24, 30.77, 31.22, 31.69], stocks: [7, 5, 5, 5, 5], imageIndex: 7 },
      { id: 'v9-8', color: 'Rose', sizes: 'S,M,L,XL,XXL', prices: [30, 30.24, 30.77, 31.22, 31.69], stocks: [7, 5, 5, 5, 5], imageIndex: 8 }
    ],
    shippingTime: shippingTimes,
    category: "Dresses",
    gender: "female",
    rating: 4.6
  },
  {
    id: 10,
    name: "Y2K Tube-top Split Dress Summer Ins Fashion Backless Short Dresses For Women",
    description: "A stylish Y2K tube-top split dress with a backless design, perfect for summer.",
    images: [
      "https://cf.cjdropshipping.com/6ab34d0a-8b6a-446e-aa45-a095b55a4344.jpg",
      "https://oss-cf.cjdropshipping.com/product/2025/01/23/06/9effcd78-afd8-4ccd-b715-d4ffb0995071.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/01/23/06/e32ece50-f2b5-4622-b914-de66def24715.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/4360924e-83e2-4d3e-b688-42fe03d252d5.jpg",
      "https://cf.cjdropshipping.com/6ab34d0a-8b6a-446e-aa45-a095b55a4344.jpg",
      "https://oss-cf.cjdropshipping.com/product/2025/01/23/06/8238a27e-e227-4984-a949-ebf4948add8d.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/01/23/06/2980a106-e3e7-43f4-9592-371cda1c3401.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/01/23/06/f9fc178a-dbd8-400f-bbf5-b0717cb12cac.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v10-1', color: 'Black', sizes: 'XS,S,M,L,XL', prices: [24, 24.59, 25.30, 25.99, 26], stocks: [3, 4,4,4,4], imageIndex: 1 },
      { id: 'v10-2', color: 'Grey', sizes: 'XS,S,M,L,XL', prices: [24, 24.59, 25.30, 25.99, 26], stocks: [3, 4,4,4,4], imageIndex: 3 },
      { id: 'v10-3', color: 'Pink', sizes: 'S,M,L,XL', prices: [24.59, 25.30, 25.99, 26], stocks: [4,4,4,4], imageIndex: 4},
      { id: 'v10-4', color: 'Red', sizes: 'XS,S,M,L,XL', prices: [24, 24.59, 25.30, 25.99, 26], stocks: [3, 4,4,4,4], imageIndex: 6 },
    ],
    shippingTime: shippingTimes,
    category: "Dresses",
    gender: "female",
    rating: 4.9
  },
  {
    id: 11,
    name: "Slim Sleeveless Slit Dress With Back Tie Design Fashion Temperament Dresses For Women Clothing",
    description: "The Slim Sleeveless Slit Dress With Back Tie Design is a chic, body-contouring piece that perfectly balances elegance and a touch of allure.",
    images: [
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/17362944/1876820258254491648.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/17362944/1876820259441479680.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/e57fe690-39b6-4e2f-a8a4-dc159559eb73.jpg",
      "https://cf.cjdropshipping.com/ace34c8f-407e-49a2-834f-c4df8d4f6806.jpg",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/17362944/1876820256706793472.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/17362944/1876820257226887168.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/370c0997-a287-4b76-a078-0e3bd14284c4.jpg",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/d67b5eac-5a1e-4312-b97b-9336dd04603b.png?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v11-1', color: 'Pink', sizes: 'S,M,L', prices: [29, 29.44, 29.88], stocks: [4, 2,4], imageIndex: 0 },
      { id: 'v11-2', color: 'Blue', sizes: 'S,M,L', prices: [29, 29.44, 29.88], stocks: [4, 2,4], imageIndex: 0 },
      { id: 'v11-3', color: 'Green', sizes: 'S,M,L', prices: [29, 29.44, 29.88], stocks: [4, 2,4], imageIndex: 0 },
      { id: 'v11-4', color: 'Purple', sizes: 'S,M,L', prices: [29, 29.44, 29.88], stocks: [4, 2,4], imageIndex: 0 },
      { id: 'v11-5', color: 'Yellow', sizes: 'S,M,L', prices: [29, 29.44, 29.88], stocks: [4, 2,4], imageIndex: 0 },
    ],
    shippingTime: shippingTimes,
    category: "Dresses",
    gender: "female",
    rating: 4.8
  },
  {
    id: 12,
    name: "Ins Tube Top Dress With Drawstring Design Summer Backless Dresses For Women Party Club Clothing",
    description: "The Ins Tube Top Dress with Drawstring Design is a trendy, backless mini dress featuring a strapless bandeau neckline.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2025/02/21/07/374e5206-82ad-40f8-8c65-6d1c0e6497fb.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/02/21/07/c4191472-d1c3-4253-9b4c-5574abb07103.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/02/21/07/1420e98f-7a15-42f0-bc1f-6ca8f25d148c.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/02/21/07/b692057c-a1a5-4856-8461-b56fab18039c.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/02/21/07/fd49cb62-ca2f-40a1-afc4-536017a267d3.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/02/21/07/f9556742-e0f4-4389-9ce2-fddbf1d4202d.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/02/21/07/9b84395f-f72f-41f6-846f-e7b7d854879b.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/02/21/07/1a3ef996-485f-4cfb-8a20-103aa7b517ac.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/04/14/07/d6b5f729-2a7f-415d-ac43-282cbda8b5ee.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v12-1', color: 'Dark Blue', sizes: 'XS,S,M,L', prices: [28, 29, 30, 31], stocks: [5, 3, 3, 3], imageIndex: 0 },
      { id: 'v12-2', color: 'Champagne', sizes: 'S,M,L', prices: [29, 30, 31], stocks: [3, 3, 3], imageIndex: 4 },
    ],
    shippingTime: shippingTimes,
    category: "Dresses",
    gender: "female",
    rating: 4.7
  },

  // BOTTOMS (4 products)
  {
    id: 13,
    name: "Retro Washed Denim Trousers Loose",
    description: "Retro washed loose denim trousers bring a classic, comfortable, and vintage streetwear aesthetic to your wardrobe. Featuring a roomy fit through the hips and thighs, these pants combine a worn-in, faded look with wide-leg or straight-cut silhouettes for maximum versatility.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/36a762e9-1fb1-4935-a961-58c3001e4703.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2024/09/18/08/84f36aa9-cceb-437c-8edc-bcb2d7d0434f.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/5c774c66-e0b0-43d1-8cf6-53638dd36b22.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/fc915570-861c-465d-a8bb-d727ffaa4ae5.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/7a8f7ae1-a7b8-4fbf-875e-52d93c04a4c2.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/f99231dd-1104-4d51-93a8-6fade782e14f.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/8f02ef1e-e398-4b4d-a6ab-8c6d65b9e2de.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v13-1', color: 'Denim Blue', sizes: 'S,M,L,XL,XXL', prices: [68, 68.32,68.55,68.76,69], stocks: [12, 15, 9, 9,8], imageIndex: 5 },
            { id: 'v13-2', color: 'Washed Black', sizes: 'S,M,L,XL,XXL', prices: [68, 68.32,68.55,68.76,69], stocks: [12, 15, 9, 9,8], imageIndex: 6 },
    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "male",
    rating: 4.5
  },
  {
    id: 14,
    name: "Khaki Pleated Loose Straight Casual Trousers",
    description: "Flowy wide-leg trousers in breathable linen blend, ideal for warm days.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2024/09/19/01/ec7d632c-d503-4ed0-a43f-2ebebc6b8cd6.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2024/09/19/01/0fb3b8a0-0ad8-4c62-915c-84f192bbfe15.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2024/09/19/01/b039cf25-f1f3-40dc-99fd-cd749dc916a0.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2024/09/19/01/5eb25b52-1c03-4689-9551-f74cccb46abf.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v14-1', color: 'Khaki', sizes: 'S,M,L,XL', prices: [60, 60,60,60,], stocks: [12, 15, 9, 9], imageIndex: 3 },
    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "male",
    rating: 4.6
  },
  {
    id: 15,
    name: "High Waist Loose Drawstring Pleated Trousers",
    description: "High-waisted loose drawstring pleated trousers are a popular, versatile style known for combining chic, elegant draping with all-day comfort. The high rise and vertical pleats create a flattering, elongating effect, while the loose, wide-leg fit and adjustable drawstring make them an ideal choice for both relaxed lounge or professional workwear.",
    images: [
      "https://cf.cjdropshipping.com/17178912/2406090201560329400.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17178912/2406090201550328400.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v15-1', color: 'White', sizes: 'S,M,L,XL', prices: [40, 40,40,40,], stocks: [12, 15, 9, 9], imageIndex: 0 },
    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
  {
    id: 16,
    name: "Graffiti Distressed Dirty Ripped Denim Trousers",
    description: "Bold graffiti-inspired distressed denim trousers featuring a dirty-ripped look, vintage wash details, and a relaxed fit for an urban street style.",
    images: [
      "https://cf.cjdropshipping.com/17193600/2406260832510320500.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17193600/2406260832520321200.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17193600/2406260832500321100.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17193600/2406260832520327800.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17193600/2406260832490327700.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v16-1', color: 'Blue', sizes: 'S,M,L,XL,XXL', prices: [60, 60, 60, 60, 60, ], stocks: [7, 5,60, 60, 60, ], imageIndex: 0 },
    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "male",
    rating: 4.7
  },

  // BAGS (7 products)
  {
    id: 17,
    name: "Women's All-match European And American Retro Large-capacity Handbag",
    description: "Ultra-soft cotton blend bags with fleece lining, perfect for any occasion.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/ce264ce7-efdb-4f71-887e-7599b61fe12b.jpg?x-oss-process=image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/b61a058f-ccc6-4872-83d6-19c3c433cac1.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/ce5942f2-9e02-4e5e-85af-29993ce3f73a.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2025/08/30/02/9af709c5-be3c-4f9f-a4d4-b945d828f2be.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2025/08/30/02/2bf19c32-ee6e-4afa-91db-e029ab1831f7_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/30/02/5c7a56e6-51bd-4c58-8a3f-b5b2c0b3ece8_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/30/02/3c2bf74a-d686-4359-9f73-0d015c989780_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/30/02/3c2bf74a-d686-4359-9f73-0d015c989780_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/30/02/2fd8f147-da7f-4de1-9e2b-cfd1d72bc976_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/30/02/2fd8f147-da7f-4de1-9e2b-cfd1d72bc976_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v17-1', color: 'Black', sizes: 'Original',prices: [101], stocks: [20], imageIndex: 1 },
            { id: 'v17-2', color: 'Brown', sizes: 'Original',prices: [101], stocks: [20], imageIndex: 2 },
      { id: 'v17-3', color: 'Coffee', sizes: 'Original',prices: [101], stocks: [20], imageIndex: 3 },
    ],
    shippingTime: shippingTimes,
    category: "Bags",
    gender: "female",
    rating: 4.9
  },
  {
    id: 18,
    name: "Denim Series Handbag Leather Special-interest Design",
    description: "Denim series handbags featuring special-interest, leather-accented designs are a massive trend. These pieces typically blend the relaxed, rugged durability of premium blue jeans with structured, refined leather detailing (like straps, piping, or bases) for a high-low aesthetic",
    images: [
      "https://cf.cjdropshipping.com/quick/product/404b0f7e-82e7-4362-a941-93a57285f5e8.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/2e5b67f9-754c-442b-9ae9-7179a991a639.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/c719f03f-c7f3-43e1-8769-87002011ec52.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/165eb6de-a73d-43c9-9be3-6ddc631d1a0b.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/1b3909e6-dc04-4bb5-a2cd-14be9b01104d.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/c07741b1-fdec-4435-9f2d-70d54872fc22.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/c524fd93-ab95-470c-aef0-48aef749c828.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v18-1', color: 'Denim With Brown', sizes: 'Original', prices: [70], stocks: [12], imageIndex: 0 },
      { id: 'v18-2', color: 'Denim With Blue', sizes: 'Original', prices: [70], stocks: [12], imageIndex: 2 },
      { id: 'v18-3', color: 'Denim With Mocha Color', sizes: 'Original', prices: [70], stocks: [12], imageIndex: 3 },
      { id: 'v18-4', color: 'Denim With Pink', sizes: 'Original', prices: [70], stocks: [12], imageIndex: 4 },
    ],
    shippingTime: shippingTimes,
    category: "Bags",
    gender: "female",
    rating: 4.8
  },
  {
    id: 19,
    name: "Women's Pure Color All-matching Large Capacity Crossbody Tote Bag",
    description: "leather",
    images: [
      "https://cf.cjdropshipping.com/quick/product/58fe43a4-f363-4fd5-88e5-c7249202f91e.jpg?x-oss-process=image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/307d91e9-1cdf-40aa-892f-a4ba7d72eb83.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/62482c57-790e-49ab-90eb-7c0ac7e17c68.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/e12e89e7-7868-42a5-9531-8d8d15053efe.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/249bb762-75d5-4a91-8c05-abbe33b45e2c.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/1843002d-be2c-4cd8-bb2e-79d69d1f82e0.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/d1279763-4528-4f3e-8e79-364d48e0bfaa.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/ac8d5edc-f39f-47d8-84ad-72f3810b7387.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2025/05/26/03/4acbbfd2-cc71-4746-85bc-77b4fb80d6e8_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/05/26/03/4acbbfd2-cc71-4746-85bc-77b4fb80d6e8_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/05/26/03/92f9815b-cc1b-4c36-b29a-b01d8ff39531_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/05/26/03/92f9815b-cc1b-4c36-b29a-b01d8ff39531_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v19-1', color: 'Caramel', sizes: 'Original', prices: [59.99], stocks: [15], imageIndex: 3 },
      { id: 'v19-2', color: 'Apricot', sizes: 'Original', prices: [59.99], stocks: [15], imageIndex: 4 },
      { id: 'v19-3', color: 'Black', sizes: 'Original', prices: [59.99], stocks: [15], imageIndex: 5 },
      { id: 'v19-4', color: 'High Grade Gray', sizes: 'Original', prices: [59.99], stocks: [15], imageIndex: 6 },
      { id: 'v19-5', color: 'Beige White', sizes: 'Original', prices: [59.99], stocks: [15], imageIndex: 7 },

    ],
    shippingTime: shippingTimes,
    category: "Bags",
    gender: "female",
    rating: 4.7
  },
  {
    id: 20,
    name: "Men's Stylish Backpack With Side Pockets, Great For College And Outdoor Activities, Sturdy & Roomy",
    description: "Oxford cloth.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2025/08/01/08/7dd69c36-f2c5-48c2-ad3e-6eea78425d23.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/01/08/325b25df-0aa5-4739-8b69-80454214330c.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/01/08/8fafe62a-77e1-4229-93ab-11e0204d7f65.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/01/08/59fc4f8f-11b2-4ae7-9fbe-cfa9f83a9012.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/01/08/ff0e8c0a-cf3c-4543-8176-36ae770b4a58.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/01/08/77d8dd8a-dd81-4292-819d-cc412d53e304.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v20-1', color: 'Grey', sizes: 'Original', prices: [45], stocks: [8], imageIndex: 1 },
      { id: 'v20-2', color: 'Black', sizes: 'Original', prices: [45], stocks: [8], imageIndex: 2 },
      { id: 'v20-3', color: 'Green', sizes: 'Original', prices: [45], stocks: [8], imageIndex: 4 },
    ],
    shippingTime: shippingTimes,
    category: "Bags",
    gender: "male",
    rating: 4.6
  },
  {
    id: 21,
    name: "Mens New-Style Functional Vest With Pockets Sports Travel Bag",
    description: "A men’s functional vest with pockets is a wearable luggage piece designed to safely store essentials while traveling or doing sports. It distributes weight across your torso, freeing your hands and eliminating the need to carry an extra bag.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/2d99fca4-5e54-4b9e-a866-9dde531b0398.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/b915a813-7de1-4285-893a-6f4bb182f0d0.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/4a78d1f4-2e03-4235-89dd-cce034681dbc.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/a6f3d6ca-6a65-4cf2-af48-d89d3d5417cb.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/88918c16-5fa6-488a-9a61-ba9d3b0df629.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/5e4d919a-d48e-474f-8392-5e8a34ea67a6.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/01/20/08/79603178-fa3a-4123-87c9-d4597d120457_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/01/20/08/11cd66a7-15b2-4d90-a8b8-a9ca2d2cec95_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v21-1', color: 'Black Leather', sizes: 'Original', prices: [30], stocks: [8], imageIndex: 2 },
      { id: 'v21-2', color: 'Black Python Pattern Leather', sizes: 'Original', prices: [30], stocks: [8], imageIndex: 3 },
      { id: 'v21-3', color: 'Orange Peel', sizes: 'Original', prices: [30], stocks: [8], imageIndex: 4 },
      { id: 'v21-4', color: 'Scorpio Camouflage', sizes: 'Original', prices: [30], stocks: [8], imageIndex: 5 },

    ],
    shippingTime: shippingTimes,
    category: "Bags",
    gender: "male",
    rating: 4.6
  },
  {
    id: 22,
    name: "Wear-resistant Waterproof Tactical Men's Backpack Backpack",
    description: "A men’s backpack with a wear-resistant waterproof design is a durable and practical luggage piece designed to protect your belongings from the elements. It features a durable fabric and a waterproof lining that can withstand rain, snow, and other weather conditions.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2025/08/16/11/6a20012b-7149-4015-be84-9597df89357b_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/16/11/072e3c20-7bb1-4dae-8d38-5bf2c4dd4fa2_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/16/11/f79a4293-354b-489b-978a-e2bad0dc04dc_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/16/11/e1d3063f-3bb2-481d-855c-f7e7e795ee8b_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/16/11/9b30be7d-1e81-4b80-b0cd-4d9028cc96b8_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/16/11/38015a6f-b6fc-442d-a86b-10303103cb1a_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/d445f12b-53a2-44e3-9f79-661e8a955710.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/c30c5896-b1c4-4845-bbe7-46e43f2b56d7.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800"
    ],
    variants: [
      { id: 'v22-1', color: 'Black Leather', sizes: 'Original', prices: [55], stocks: [8], imageIndex: 7 },
      { id: 'v22-2', color: 'Camouflage', sizes: 'Original', prices: [55], stocks: [8], imageIndex: 8 }
   

    ],
    shippingTime: shippingTimes,
    category: "Bags",
    gender: "male",
    rating: 4.6
  },
    {
    id: 23,
    name: "Multi-functional Large Capacity Portable 15-inch Computer Travel Backpack",
    description: "Compact and versatile, the Asenlin Travel Laptop Backpack and mixi Expandable Travel Backpack are top-tier choices that feature dedicated 15-inch computer sleeves, massive 20-35L expandability, built-in USB charging, and TSA-friendly layouts for everyday commutes or 3-5 day trips.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2025/03/09/06/1526402f-2fb5-4067-9b55-f6c96829c07b_fine.jpeg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2025/03/09/06/f6ffccc2-500c-45b4-973c-366dce2ed8be_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/03/09/06/da7c8f0f-d3b8-446c-83d2-3b0ba5153b32_trans.jpeg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2025/03/09/06/09d8adc2-5973-40f3-b829-d4f1b87d3df8_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v23-1', color: 'Black', sizes: 'Original', prices: [110], stocks: [8], imageIndex: 2 }   

    ],
    shippingTime: shippingTimes,
    category: "Bags",
    gender: "male",
    rating: 4.6
  },



   {
    id: 24,
    name: "Women Casual Tie Waist Ruffle Trim Flowy Dress",
    description: "A women's casual tie-waist ruffle trim flowy dress is a universally flattering, breezy wardrobe staple perfect for warm weather.",
    images: [
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/3b921bd4-beb1-4716-8a95-b12755561275.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/13f505b4-e82e-4646-a981-bfa3e4204cdd.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/94f6787e-67f3-4094-84b4-e43603b28c1e.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/b5d49ae0-7f86-458e-81d4-bc6b378715d0.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/44f06556-728a-4499-a4b7-1b73e7e35a28.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/903d1d9b-811c-4256-a869-600bb5e503cd.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/0d10c1c6-4499-4165-a79c-20daf7acfd90.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/01eabcc0-4d2c-41e8-86f5-4c67819ceede.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v24-1', color: 'Blue', sizes: 'S,M,L,XL', prices: [30.55, 30.78, 30.00, 30.77], stocks: [14, 10, 8, 6], imageIndex: 0 },
      { id: 'v24-2', color: 'Pink', sizes: 'S,M,L,XL', prices: [30.55, 30.78, 30.00, 30.77], stocks: [14, 10, 8, 6], imageIndex: 1 },
      { id: 'v24-3', color: 'White', sizes: 'S,M,L,XL', prices: [30.55, 30.78, 30.00, 30.77], stocks: [14, 10, 8, 6], imageIndex: 2 },
      { id: 'v24-4', color: 'Purple', sizes: 'S,M,L,XL', prices: [30.55, 30.78, 30.00, 30.77], stocks: [14, 10, 8, 6], imageIndex: 3 },
      { id: 'v24-5', color: 'Burgundy', sizes: 'S,M,L,XL', prices: [30.55, 30.78, 30.00, 30.77], stocks: [14, 10, 8, 6], imageIndex: 4 },
      { id: 'v24-6', color: 'Green', sizes: 'S,M,L,XL', prices: [30.55, 30.78, 30.00, 30.77], stocks: [14, 10, 8, 6], imageIndex: 5 },
    ],
    shippingTime: shippingTimes,
    category: "Dresses",
    gender: "female",
    rating: 4.7
  },
  
 {
    id: 25,
    name: "Sexy Sweet Double Strap Vestidos Off Shoulder Dress For Women Vestido Fairy Mini Loose Dresses Summer New Sheer Mesh Long Sleeve",
    description: "The Sexy Sweet Double Strap Vestidos Off Shoulder Dress features an airy, fairy-inspired aesthetic. This sheer mesh, long-sleeve mini dress combines a relaxed loose fit with delicate double straps and an off-the-shoulder neckline, making it a perfect lightweight piece for summer outings, festivals, and parties.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/9cc8ae12-70df-45aa-afe3-38a6f8bec61d.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/a474eb49-2fc0-4a22-9649-3f88efbe42ff.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/06/11/09/53499ace-184f-4af5-8c09-45e4670394ec_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v25-1', color: 'Pink', sizes: 'S,M,L,XL,XXL', prices: [35.55, 35.78, 36.00, 36.77,36.99], stocks: [14, 10, 8, 6, 4], imageIndex: 0 },
    ],
    shippingTime: shippingTimes,
    category: "Dresses",
    gender: "female",
    rating: 4.7
  },

{
    id: 26,
    name: "Womens Chest Wrapping Backless Tube-Top Waist-Cinching Evening Gown Long Dress Women'S Solid Sexy Elegant Clothes Party Club Prom Summer Outfit",
    description: "This stunning evening gown features a chest wrapping design with a backless tube-top style, waist-cinching silhouette, and solid sexy elegant clothes perfect for party club prom summer outfits.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2026/03/14/05/6b7fc510-e887-4dd7-b5b1-810046661bcc.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/14/05/712af48f-996b-4323-b609-ad8c17a288c8.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/14/05/18c5f9b6-ad9a-47cc-846a-4d337d671c3e.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/14/05/f534dde5-69b3-4e74-b758-d405f693deb6.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/14/05/e817f61d-1108-4cd3-aea1-41b41f79e129.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/14/05/9a18af60-339f-4efa-869b-4a3bf910eda9.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/14/05/ae167907-1756-4254-b8ea-17cc0de319a4.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/14/05/8c57a9a9-1530-42cb-81dc-6dd2428871da.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/14/05/d01bb5ef-d5bb-4883-a7f8-4eaab4551513.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v26-1', color: 'Brick Red', sizes: 'S,M,L,XL', prices: [45,45,45,45], stocks: [14, 10, 8, 6], imageIndex: 0 },
            { id: 'v26-2', color: 'White', sizes: 'S,M,L,XL', prices: [45,45,45,45], stocks: [14, 10, 6, 4], imageIndex: 4 },
            { id: 'v26-3', color: 'Green', sizes: 'S,M,L,XL', prices: [45,45,45,45], stocks: [14, 8, 6, 4], imageIndex: 7 },
    ],
    shippingTime: shippingTimes,
    category: "Dresses",
    gender: "female",
    rating: 4.7
  },

  {
    id: 27,
    name: "Women's Solid Color Sexy Halter Hollow-out Jumpsuit",
    description: "combine bold design cut-outs with a streamlined, sleek silhouette. These statement pieces are ideal for nightlife, summer festivals, resort wear, or high-fashion parties.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/de04601a-18c2-4924-99e1-bc249d042a13.jpg?x-oss-process=image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/7232be4a-a04a-4ad8-bcf3-881d17e7f27c.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/5baabd2e-f954-4fdd-9c29-842232822873.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/169a29e4-331e-48bf-8542-7186ee307f87.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/ad7f4aeb-24e9-4fa7-9115-dff83749a222.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2025/02/04/01/d3534831-0c7a-45db-bb25-d0b846bc066d.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/02/04/01/b4586bd0-f02f-4840-ba92-1f22c47d7bc8.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/02/04/01/547908b7-9316-44f7-9352-90e490035f01.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/02/04/01/ad3888a7-327d-4d42-a2db-86784748231d.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v27-1', color: 'Black', sizes: 'S,M,L,XL,XXL', prices: [39,39,39,39,39], stocks: [14, 10, 8, 6,7], imageIndex: 1 },
            { id: 'v27-2', color: 'White', sizes: 'S,M,L,XL,XXL', prices: [39,39,39,39], stocks: [14, 10, 6, 4,8], imageIndex: 2 },
            { id: 'v27-3', color: 'Orange', sizes: 'S,M,L,XL,XXL', prices: [39,39,39,39], stocks: [14, 8, 6, 4,9], imageIndex: 3 },
            { id: 'v27-4', color: 'Red', sizes: 'S,M,L,XL,XXL', prices: [39,39,39,39], stocks: [14, 8, 6, 4,10], imageIndex: 4 },

    ],
    shippingTime: shippingTimes,
    category: "Jumpsuits",
    gender: "female",
    rating: 4.7
  },


  {
    id: 28,
    name: "Belly Contracting Hip Lift Body Shaping Jumpsuit",
    description: "This hip lift body shaping jumpsuit is designed to help you achieve a more defined and toned midsection. It features a high waistline and a fitted design that hugs your curves, providing a flattering and supportive fit. The jumpsuit is made from high-quality materials that are comfortable and breathable, making it perfect for any workout or activity.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2025/08/25/05/c9d36751-f381-4189-8107-23a6dedeb500_fine.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/25/05/95564187-0958-4646-a052-f03d52a0130c_fine.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/25/05/686a09f7-6979-4028-8c1c-24129de26e1b_fine.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/25/05/d41fc1ea-3bb8-49d5-bd56-267c29523889_fine.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/25/05/075915c6-3dd0-410e-b515-acbc9c74e405_fine.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/25/05/6e80cca4-e6e5-49ba-8127-c1ead886c951_fine.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/08/25/05/f227e404-672f-4a19-bf2f-aa67d3aa3686_fine.jpeg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v28-1', color: 'Black', sizes: 'S,M,L,XL,2XL,3XL,4XL,5XL', prices: [41,41,41,41,41,41,41,41], stocks: [14, 10, 8, 6,7,6,5,4], imageIndex: 0 },
            { id: 'v28-2', color: 'Skin Color', sizes: 'S,M,L,XL,2XL,3XL,4XL,5XL', prices: [41,41,41,41,41,41,41,41], stocks: [14, 10, 8, 6,7,6,5,4], imageIndex: 2 },

    ],
    shippingTime: shippingTimes,
    category: "Jumpsuits",
    gender: "female",
    rating: 4.7
  },

   {
    id: 29,
    name: "Spaghetti Strap High Waist Jumpsuit For Women",
    description: "This high waist jumpsuit features a spaghetti strap design that adds a touch of elegance and style to any outfit. The jumpsuit is made from high-quality materials that are comfortable and breathable, making it perfect for any workout or activity.",
  
    images: [
      "https://cf.cjdropshipping.com/17100288/2403100301200320900.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/4beb9ab6-b0d4-4bc8-8da3-53fede51d973.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/ef5c7874-936d-45b0-9024-f756b4336d6d.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/0838c132-b43a-4765-ae1f-519294637ecf.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/180e633f-98e4-4353-bfd1-07a1e3609f0c.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800"
    ],
    variants: [
      { id: 'v29-1', color: 'LC6411667 Black', sizes: 'XS,S,M,L,XL', prices: [39,39,39,39,39], stocks: [14, 10, 8, 6,7], imageIndex: 0 },
            { id: 'v29-2', color: 'LC6411667P1109', sizes: 'XS,S,M,L,XL,XS', prices: [39,39,39,39], stocks: [14, 10, 6, 4,8], imageIndex: 1 },
            { id: 'v29-3', color: 'LC6411667P203', sizes: 'XS,S,M,L,XL', prices: [39,39,39,39], stocks: [14, 8, 6, 4,9], imageIndex: 2 },
            { id: 'v29-4', color: 'LC6411667P608', sizes: 'XS,S,M,L,XL', prices: [39,39,39,39], stocks: [14, 8, 6, 4,10], imageIndex: 3 },
                        { id: 'v29-5', color: 'LC6411667P704', sizes: 'XS,S,M,L,XL', prices: [39,39,39,39], stocks: [14, 8, 6, 4,10], imageIndex: 4 },


    ],
    shippingTime: shippingTimes,
    category: "Jumpsuits",
    gender: "female",
    rating: 4.7
  },
   {
    id: 30,
    name: "V-neck Halter Neck Jumpsuit For Women",
    description: "This V-neck halter neck jumpsuit features a high waistline and a fitted design that hugs your curves, providing a flattering and supportive fit. The jumpsuit is made from high-quality materials that are comfortable and breathable, making it perfect for any occasion.",
  
    images: [
      "https://oss-cf.cjdropshipping.com/product/2026/03/23/07/b8e18ec7-4fa2-4495-85b6-a4b596e3dc59.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/23/07/dbb47db5-d6c9-4e9d-9d80-fb7f1dd81f95.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/23/07/1c08535e-eed5-425f-8b22-f4d438c7032f.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/23/07/95f5b72e-be45-4590-a38f-8e497d9e8d75.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/23/07/2e8813a0-fb57-4efb-bf17-c318865a875e.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/23/07/85ca0503-0f11-4175-be07-138c99d95609.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/03/23/07/8864558f-08cf-4569-a566-4eb7457ae252.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v30-1', color: 'Blue', sizes: 'S,M,L,XL,2XL,3XL', prices: [39,39,39,39,39,39], stocks: [14, 10, 8, 6,7,63], imageIndex: 1 },
            { id: 'v30-2', color: 'Apricot', sizes: 'S,M,L,XL,2XL,3XL', prices: [39,39,39,39,39,39], stocks: [14, 10, 8, 6,7,63], imageIndex: 2 },
      { id: 'v30-3', color: 'Black', sizes: 'S,M,L,XL,2XL,3XL', prices: [39,39,39,39,39,39], stocks: [14, 10, 8, 6,7,63], imageIndex: 3 },
      { id: 'v30-4', color: 'Fluorescent Yellow', sizes: 'S,M,L,XL,2XL,3XL', prices: [39,39,39,39,39,39], stocks: [14, 10, 8, 6,7,63], imageIndex: 4 },
      { id: 'v30-5', color: 'White', sizes: 'S,M,L,XL,2XL,3XL', prices: [39,39,39,39,39,39], stocks: [14, 10, 8, 6,7,63], imageIndex: 5 },
      { id: 'v30-6', color: 'Wine Red', sizes: 'S,M,L,XL,2XL,3XL', prices: [39,39,39,39,39,39], stocks: [14, 10, 8, 6,7,63], imageIndex: 6 },



    ],
    shippingTime: shippingTimes,
    category: "Jumpsuits",
    gender: "female",
    rating: 4.7
  },
  {
    id: 31,
    name: "Sports Jumpsuit Hip Lifting Backless Women Elastic",
    description: "Elastic, backless sports jumpsuits with hip-lifting features combine compression technology and structural design to enhance your silhouette during high-intensity or leisure workouts. ",
  
    images: [
      "https://cf.cjdropshipping.com/17192736/2406250904050329900.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17192736/2406250904060321600.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17192736/2406250904050328100.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17192736/2406250904050324700.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17192736/2406250904060327100.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v31-1', color: 'Black', sizes: 'M,L', prices: [21.99,22.55], stocks: [14, 10], imageIndex: 0 },
      { id: 'v31-2', color: 'Blue', sizes: 'M,L', prices: [21.99,22.55], stocks: [14, 10], imageIndex: 1 },
      { id: 'v31-3', color: 'Olive Green', sizes: 'M,L', prices: [21.99,22.55], stocks: [14, 10], imageIndex: 2 },
      { id: 'v31-4', color: 'Pink', sizes: 'M,L', prices: [21.99,22.55], stocks: [14, 10], imageIndex: 3 },
      { id: 'v31-5', color: 'White', sizes: 'M,L', prices: [21.99,22.55], stocks: [14, 10], imageIndex: 4 }



    ],
    shippingTime: shippingTimes,
    category: "Jumpsuits",
    gender: "female",
    rating: 4.7
  },
  {
    id: 32,
    name: "Sports Yoga Jumpsuit Shorts Rompers Back Hollow Seamless Bodysuit Women",
    description: "Seamless yoga jumpsuit shorts and rompers with a hollow-back design eliminate chafing while providing targeted ventilation during high-movement activities like yoga, pilates, or weight training. ",
  
    images: [
      "https://ym-boutique.com/cdn/shop/files/4a909690-0894-4335-9fa4-1751e34306b5.jpg?v=1747382662&width=700",
      "https://cf.cjdropshipping.com/17110656/2403220154200325600.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17110656/2403220154200327400.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17110656/2403220154200323300.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://ym-boutique.com/cdn/shop/files/33c79192-dde2-4885-b8df-efcc703c0c4e.jpg?v=1747382675&width=700",
      "https://cf.cjdropshipping.com/17110656/2403220154200326700.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17110656/2403220154200329300.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v32-1', color: 'Blue', sizes: 'S,M,L,XL', prices: [30,30,30,30], stocks: [14, 10, 8, 6], imageIndex: 0 },
      { id: 'v32-2', color: 'Black', sizes: 'S,M,L,XL', prices: [30,30,30,30], stocks: [14, 10, 8, 6], imageIndex: 3 },
      { id: 'v32-3', color: 'Brown', sizes: 'S,M,L,XL', prices: [30,30,30,30], stocks: [14, 10, 8, 6], imageIndex: 4 },
      { id: 'v32-4', color: 'Grey', sizes: 'S,M,L,XL', prices: [30,30,30,30], stocks: [14, 10, 8, 6], imageIndex: 5 },
      { id: 'v32-5', color: 'Pink', sizes: 'S,M,L,XL', prices: [30,30,30,30], stocks: [14, 10, 8, 6], imageIndex: 1 }
    ],
    shippingTime: shippingTimes,
    category: "Jumpsuits",
    gender: "female",
    rating: 4.7
  },
   {
    id: 33,
    name: "Women's Summer Jumpsuit Round Neck Casual Sleeveless Solid Color Short Jumpsuit With Pockets Women Turtle Neck Holiday Beach Shorts",
    description: "The listed item describes a versatile women's summer short jumpsuit (romper) featuring a functional, relaxed design ideal for warm weather and beach vacations. ",
  
    images: [
      "https://oss-cf.cjdropshipping.com/product/2025/03/04/15/3e4c954a-a4f7-4ee3-83f8-fe6e55784442.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/03/04/15/bb61c6ac-c310-464a-a432-b9a06c09f259.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/03/04/15/0b3b23d6-0512-40a0-ae26-1a58f347e488.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/03/04/15/e61e03b6-8b17-451c-b650-19ffbf76ed1c.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/03/04/15/32b87a2c-2a22-4eaf-924b-cec6c8294fc2.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/03/04/15/8cd4de45-9671-4e66-91a3-67b3e7ad095d.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/03/04/15/97dd9fed-7ca2-49c3-a455-069051e066dc.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/03/04/15/fa681416-ffaf-414f-8966-ba7e23947ca9.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/03/04/15/6ca4b5ea-46d5-4b73-a8ed-f9aefd30da84.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v33-1', color: 'Apricot', sizes: 'S,M,L,XL', prices: [35,35,35,35], stocks: [14, 10, 8, 6], imageIndex: 1 },
           { id: 'v33-2', color: 'Blue', sizes: 'S,M,L,XL', prices: [35,35,35,35], stocks: [14, 10, 8, 6], imageIndex: 2 },
      { id: 'v33-3', color: 'Dark Gray', sizes: 'S,M,L,XL', prices: [35,35,35,35], stocks: [14, 10, 8, 6], imageIndex: 3 },
      { id: 'v33-4', color: 'Green', sizes: 'S,M,L,XL', prices: [35,35,35,35], stocks: [14, 10, 8, 6], imageIndex: 4 },
      { id: 'v33-5', color: 'Light Green', sizes: 'S,M,L,XL', prices: [35,35,35,35], stocks: [14, 10, 8, 6], imageIndex: 5 },
      { id: 'v33-6', color: 'Orange', sizes: 'S,M,L,XL', prices: [35,35,35,35], stocks: [14, 10, 8, 6], imageIndex: 6 },
      { id: 'v33-7', color: 'Pink', sizes: 'S,M,L,XL', prices: [35,35,35,35], stocks: [14, 10, 8, 6], imageIndex: 7 },
      { id: 'v33-8', color: 'Rose Red', sizes: 'S,M,L,XL', prices: [35,35,35,35], stocks: [14, 10, 8, 6], imageIndex: 8 },

],
    shippingTime: shippingTimes,
    category: "Jumpsuits",
    gender: "female",
    rating: 4.7
  },
  {
    id: 34,
    name: "Cotton And Linen Jumpsuit Loose Waist Short Sleeve Women",
    description: "This V-neck halter neck jumpsuit features a high waistline and a fitted design that hugs your curves, providing a flattering and supportive fit. The jumpsuit is made from high-quality materials that are comfortable and breathable, making it perfect for any occasion.",
  
    images: [
      "https://cf.cjdropshipping.com/17139168/2404240545500321300.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17139168/2404240545530320400.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17139168/2404240545500323900.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/3c4df480-8e83-4c39-904c-6cc02c5cd029.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2024/04/24/03/01af8efd-b7cb-46d1-ac87-d71e2156ebdc.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/126c4252-ff1a-4bc8-b130-0d2e9568d7b1.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/17139168/2404240545480320400.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17139168/2404240545480326800.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17139168/2404240545520323100.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17139168/2404240545460327800.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v34-1', color: 'Brick Red', sizes: 'S,M,L,XL,2XL', prices: [34,34,34,34,34], stocks: [10, 8, 6,7,63], imageIndex: 1 },
          { id: 'v34-2', color: 'Blue', sizes: 'S,M,L,XL,2XL', prices: [34,34,34,34,34], stocks: [10, 8, 6,7,63], imageIndex: 2 },
      { id: 'v34-3', color: 'Black', sizes: 'S,M,L,XL,2XL', prices: [34,34,34,34,34], stocks: [10, 8, 6,7,63], imageIndex: 3 },
      { id: 'v34-4', color: 'Grey', sizes: 'S,M,L,XL,2XL', prices: [34,34,34,34,34], stocks: [10, 8, 6,7,63], imageIndex: 4 },
      { id: 'v34-5', color: 'Green', sizes: 'S,M,L,XL,2XL', prices: [34,34,34,34,34], stocks: [10, 8, 6,7,63], imageIndex: 5 },

    ],
    shippingTime: shippingTimes,
    category: "Jumpsuits",
    gender: "female",
    rating: 4.7
  },
  {
    id: 35,
    name: "Hollow-out Tight Jumpsuit Women Backless",
    description: "Turn heads and make a bold statement with our Hollow-Out Backless Tight Jumpsuit. Engineered to hug your curves in all the right places, this one-piece silhouette features a striking open-back design paired with modern geometric cutouts.",
  
    images: [
      "https://cf.cjdropshipping.com/quick/product/1bfc0c0e-67a9-4a21-b17f-af93ea680310.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/d6e42b8c-2b04-4e8a-99d4-22dfd3921136.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/17171136/2405310154160326600.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17171136/2405310154150328200.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17171136/2405310154210320400.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17171136/2405310154190329000.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v35-1', color: 'Black', sizes: 'S,M,L,XL', prices: [25,25,25,25], stocks: [14, 10, 8, 6], imageIndex: 2 },
             { id: 'v35-2', color: 'Blue', sizes: 'S,M,L,XL', prices: [25,25,25,25], stocks: [14, 10, 8, 6], imageIndex: 3 },
      { id: 'v35-3', color: 'White', sizes: 'S,M,L,XL', prices: [25,25,25,25], stocks: [14, 10, 8, 6], imageIndex: 4 },
      { id: 'v35-4', color: 'Wine Red', sizes: 'S,M,L,XL', prices: [25,25,25,25], stocks: [14, 10, 8, 6], imageIndex: 5 },

    ],
    shippingTime: shippingTimes,
    category: "Jumpsuits",
    gender: "female",
    rating: 4.7
  },
    {
    id: 36,
    name: "Amazon Cross-Border Summer New Tops Women's European And American Fashion Ruffled Tube Top Halterneck Sexy Hot Girl Tops",
    description: "This Amazon cross-border summer new tops for women feature a stylish and trendy design that is perfect for the European and American fashion scene. The ruffled tube top halterneck adds a touch of elegance and femininity, making it a must-have for any hot girl looking to make a statement this summer.",
    images: [
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/3cb049ed-e337-4439-b398-cb0659257ba3.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/bd8699c4-5721-4da6-84b3-f9bbcf49c7d1.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/fb384fbd-1be5-4a7a-b0ab-e7f47b7ce078.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/a15c1e0f-09a6-4595-8b92-57a1db86b134.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/b1248ab7-dbeb-4a7d-8f39-d7827a77a915.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/88ef998f-09f4-49ae-a124-0cd88057c3af.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/4d4d9700-9609-4c70-a308-0ed08bb6a6b3.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/2b94437c-f188-40ea-ab0e-7705d8fa674d.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v36-1', color: 'Blue', sizes: 'S,M,L,XL', prices: [22, 22, 22, 22], stocks: [15, 12, 8, 6], imageIndex: 0 },
            { id: 'v36-2', color: 'Black', sizes: 'S,M,L,XL', prices: [22, 22, 22, 22], stocks: [15, 12, 8, 6], imageIndex: 1},
      { id: 'v36-3', color: 'Yellow', sizes: 'S,M,L,XL', prices: [22, 22, 22, 22], stocks: [15, 12, 8, 6], imageIndex: 2 },
      { id: 'v36-4', color: 'White', sizes: 'S,M,L,XL', prices: [22, 22, 22, 22], stocks: [15, 12, 8, 6], imageIndex: 3 },
      { id: 'v36-5', color: 'Purple', sizes: 'S,M,L,XL', prices: [22, 22, 22, 22], stocks: [15, 12, 8, 6], imageIndex: 4 },

    ],
    shippingTime: shippingTimes,
    category: "Tops",
    gender: "female",
    rating: 4.8
  },
  {
    id: 37,
    name: "Spider webTank Tops Kawaii Tank Tops Gothic Tank Tops Punk Tank Tops Dark Tops Street Tank Tops aesthetic Tank Tops y2k Tops",
    description: "Make a bold statement with this Spider Web Tank Top, designed for effortless Y2K, gothic, and punk street style. Crafted from a soft, stretchy, and breathable fabric blend, this versatile piece features a striking web graphic that hugs your silhouette for a flattering fit.",
    images: [
      "https://cf.cjdropshipping.com/1621825158177.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1621825158168.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1621825158169.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1621825158161.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v37-1', color: 'White', sizes: 'S,M,L', prices: [18, 18, 18], stocks: [15, 12, 8], imageIndex: 0 },
            { id: 'v37-2', color: 'Red', sizes: 'S,M,L', prices: [18, 18, 18], stocks: [15, 12, 8], imageIndex: 1},


    ],
    shippingTime: shippingTimes,
    category: "Tops",
    gender: "female",
    rating: 4.8
  },
  // SETS (2 products)
     {
    id: 38,
    name: "Women's Knitted Asymmetric Sweater Set Casual Two Piece Outfit With Irregular Hem Design For Daily Clothing",
    description: "Made from a cozy, soft-touch knit, this two-piece outfit pairs a stylish irregular-hem top with matching bottoms for an effortlessly modern silhouette. Wear them together for an instant, polished look, or style each piece separately to get more mileage out of your everyday wardrobe.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2026/09/03/02/1c605021-dd39-4c79-97f0-2fc6bc678f0d.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/09/03/02/216793f9-14fd-4d67-9689-ba9f2e55dfea.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/09/03/02/03c17a2f-8217-4c7d-b460-cfcafa61cfa3.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/09/03/02/df867e27-d999-4775-a4b8-b77154408918.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/11/12/05/fae7d226-26c7-4329-9a8a-ca46d9e2798b.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/11/21/07/47ffff42-e5e5-4444-8feb-c25f27245cce.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/11/12/05/8c5e0438-1fbe-444a-a462-cce2cfb0ce9a.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/09/03/02/76b18140-19ed-4e0d-8879-1629a4c35934.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/09/03/02/bd6072a3-15aa-4677-bc1d-73cb0e297b45.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/11/21/07/a8b4a436-45c7-41d9-9e8f-3d6e685934ae.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/11/21/07/9381d663-6ca5-407f-ba3e-163170c82449.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/11/12/01/6725c658-d8a6-4cd9-9167-ae6442184349.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/11/12/05/f2fe48fe-a858-40e7-ae0e-f90d5e6fa620.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/11/12/05/7acb562f-ba05-495c-8a34-cf32120a6227.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800"
    ],
    variants: [
      { id: 'v38-1', color: 'Wine Red', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 0 },
      { id: 'v38-2', color: 'Apricot', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 1 },
      { id: 'v38-3', color: 'Army Green', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 2 },
      { id: 'v38-4', color: 'Black', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 3 },
      { id: 'v38-5', color: 'Dark brown', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 4 },
      { id: 'v38-6', color: 'Dark gray', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 5 },
      { id: 'v38-7', color: 'Emerald green', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 6 },
      { id: 'v38-8', color: 'Gray', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 7 },
      { id: 'v38-9', color: 'Light Blue', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 8 },
      { id: 'v38-10', color: 'Milky white', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 9 },
      { id: 'v38-11', color: 'Navy Blue', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 10 },
      { id: 'v38-12', color: 'Orange', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 11 },
      { id: 'v38-13', color: 'Purple', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 12 },
      { id: 'v38-14', color: 'Yellow', sizes: 'S,M,L,XL,XXL,3XL', prices: [51,51,51,51,51,51], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 13 },


    ],
    shippingTime: shippingTimes,
    category: "Sets",
    gender: "female",
    rating: 4.8
  },
  {
    id: 39,
    name: "Fashion Casual Set",
    description: "A lightweight matching top and trouser set made for effortless everyday dressing. Pair together or mix each piece with your wardrobe favourites.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/49f0b13c-122f-4235-b3bd-b846530a88dc.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/e979a942-f15b-4853-954f-7a72ceb66be3.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/e07476db-1b98-4d41-bd23-d0d9e0f1061b.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/ab6c50e2-7697-42b1-a488-0da36adcc296.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/42c5a942-1beb-4272-b5fb-01598924d474.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/0af3eaf2-bc5b-49ef-b182-414e236f5c65.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/ffcfc58d-7905-48d7-a2ae-20e39f358483.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/6f4bf29c-e6c3-4a77-b22b-9214e20f3648.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/fafdd341-fb1f-433e-bd17-ada4fffe35ab.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/a3aa6678-48b6-4a30-b161-bcdc95081fde.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v39-1', color: 'Silver Gray', sizes: 'S,M,L,XL,XXL', prices: [44, 44, 44, 44,44], stocks: [12, 10, 8, 6,3], imageIndex: 0 },
      { id: 'v39-2', color: 'Rose Red', sizes: 'S,M,L,XL,XXL', prices: [44, 44, 44, 44,44], stocks: [12, 10, 8, 6,3], imageIndex: 1 }
    ],
    shippingTime: shippingTimes,
    category: "Sets",
    gender: "female",
    rating: 4.7
  },
    {
    id: 40,
    name: "Multicolor Round Neck Abstract Long-Sleeved Tops and Tops",
    description: "Crafted from a soft, breathable fabric for all-day comfort, this versatile piece features a vibrant abstract print and a classic crew neckline that flatters any look. Easily dress it up with tailored trousers or keep it casual with your favorite denim for effortless, eye-catching style every day.",
    images: [
      "https://cf.cjdropshipping.com/299da0ec-97e1-482d-9fc3-bb501afb1a33.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/f5bfd03f-b5ff-49b1-ac0b-068678c71119.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/8255da46-a99a-4eee-bf8d-4b2f2b863e2a.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/30533923-c59d-4ba0-a870-7caed297eda7.png?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v40-1', color: 'Yellow', sizes: 'S,M,L,XL,XXL,3XL', prices: [22,22,22,22,22,22], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 0 },
            { id: 'v40-2', color: 'Blue', sizes: 'S,M,L,XL,XXL,3XL', prices: [22,22,22,22,22,22], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 1 },
      { id: 'v40-3', color: 'Red', sizes: 'S,M,L,XL,XXL,3XL', prices: [22,22,22,22,22,22], stocks: [15, 12, 8, 6, 4, 2], imageIndex: 2 },


    ],
    shippingTime: shippingTimes,
    category: "Tops",
    gender: "female",
    rating: 4.8
  },
      {
    id: 41,
    name: "Women's bikini bikini tops",
    description: "This bikini top is designed to provide a flattering fit and support for all body types. The adjustable straps and back closure allow for a customizable fit, while the soft, quick-drying fabric ensures comfort and durability. Perfect for lounging by the pool or hitting the beach, this bikini top is a must-have for any summer wardrobe.",
    images: [
      "https://cf.cjdropshipping.com/16778016/1631606105635426304.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/16778016/1631606098312171520.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/16778016/1631606110412738560.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/16778016/1631606124614651904.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/16778016/1631606119522766848.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/16778016/1631606115433320448.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/16778016/1631606143585488896.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cc-west-usa.oss-us-west-1.aliyuncs.com/2b950ef6-4edf-422b-80af-761302717507.png?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v41-1', color: 'White', sizes: 'S,M,L,', prices: [14,14,14], stocks: [15, 12, 8], imageIndex: 0 }


    ],
    shippingTime: shippingTimes,
    category: "Tops",
    gender: "female",
    rating: 4.8
  },
 {
    id: 42,
    name: "Women's loose shirt tops",
    description: "This loose shirt top is designed to provide a flattering fit and support for all body types. The adjustable straps and back closure allow for a customizable fit, while the soft, quick-drying fabric ensures comfort and durability. Perfect for lounging by the pool or hitting the beach, this shirt top is a must-have for any summer wardrobe.",
    images: [
      "https://cf.cjdropshipping.com/15993216/617883359054.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/20200906/253526747205302.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/20200906/7283241561778.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/20200906/4226860667092.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v42-1', color: 'Cream color', sizes: 'S,M,L,', prices: [32,32,32], stocks: [15, 12, 8], imageIndex: 0 }


    ],
    shippingTime: shippingTimes,
    category: "Tops",
    gender: "female",
    rating: 4.8
  },
 {
    id: 43,
    name: "Women Tight Fitness Yoga Suits Off Shoulder Tops And Shorts Tops 2pcs Set",
    description: "This women's tight fitness yoga suit is designed for optimal performance and style. The off-shoulder tops provide a flattering fit, while the matching shorts offer comfort and flexibility during workouts. Made from high-quality, moisture-wicking fabric, this 2-piece set is perfect for yoga, gym sessions, or casual wear.",
    images: [
      "https://elyvorallc.com/cdn/shop/files/9c31207b-288f-4d56-886f-56958c7e375e.jpg?v=1785489935&width=800",
      "https://elyvorallc.com/cdn/shop/files/4e251aec-e839-4ce4-b38d-1c8cc5ca505f.jpg?v=1785489935&width=800",
      "https://cf.cjdropshipping.com/1616048963876.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1616048963865.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1616048963881.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v43-1', color: 'Black', sizes: 'S,M,L,', prices: [32,32,32], stocks: [15, 12, 8], imageIndex: 0 },
            { id: 'v43-2', color: 'Khaki', sizes: 'S,M,L,', prices: [32,32,32], stocks: [15, 12, 8], imageIndex: 1 }



    ],
    shippingTime: shippingTimes,
    category: "Tops",
    gender: "female",
    rating: 4.8
  },
  {
    id: 44,
    name: "romance Ruffles see-through tops",
    description: "This romance ruffles see-through top is designed to provide a flattering fit and support for all body types. The adjustable straps and back closure allow for a customizable fit, while the soft, quick-drying fabric ensures comfort and durability. Perfect for lounging by the pool or hitting the beach, this see-through top is a must-have for any summer wardrobe.",
    images: [
      "https://cf.cjdropshipping.com/16778016/1631610236001456128.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/16778016/1631610251776233472.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/16778016/1631610244230680576.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/16778016/1631610259237900288.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/16778016/1631610295946448896.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/caa10193-6430-4177-b7a8-6eedc62e02e5.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v44-1', color: 'Black', sizes: 'S,M,L,', prices: [22,22,22], stocks: [15, 12, 8], imageIndex: 0 },
            { id: 'v44-2', color: 'White', sizes: 'S,M,L,', prices: [22, 22,22], stocks: [15, 12, 8], imageIndex: 1 }



    ],
    shippingTime: shippingTimes,
    category: "Tops",
    gender: "female",
    rating: 4.8
  },
   {
    id: 45,
    name: "Women's Glamour Pajamas Lingerie Tops",
    description: "This women's glamour pajamas lingerie top is designed to provide a flattering fit and support for all body types. The adjustable straps and back closure allow for a customizable fit, while the soft, quick-drying fabric ensures comfort and durability. Perfect for lounging by the pool or hitting the beach, this lingerie top is a must-have for any summer wardrobe.",
    images: [
      "https://cf.cjdropshipping.com/84922c72-ead6-497b-aed4-0f6d11646f70.JPG?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/bdcfbf52-e42c-433d-a98c-5631f934b218.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/ebc79c30-e633-4677-bd6b-f9b1bcb2d9ae.JPG?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/d41836fe-1abb-4344-980c-06e4f31f86d0.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/36207c96-2be4-4101-bb35-b77f3d43d5ec.png?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v45-1', color: 'Black', sizes: 'S,M,L,', prices: [20,20,20], stocks: [15, 12, 8], imageIndex: 0 }



    ],
    shippingTime: shippingTimes,
    category: "Tops",
    gender: "female",
    rating: 4.8
  },
      {
    id: 46,
    name: "American Style Black Denim Capris - High Waisted Washed Straight Leg Loose Fit Casual Summer Shorts",
    description: "These American Style Black Denim Capris are designed for a relaxed, casual look. Featuring a high-waisted fit and washed straight leg design, they offer comfort and style for everyday wear. Perfect for pairing with your favorite tops and sneakers for a laid-back summer outfit.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/7098df26-a429-4620-bdd3-3866b5edf0c3.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/5c9d7d3b-089a-4113-9d7c-ffe5f70b18bc.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/c065b10a-2535-4c1b-8271-e834c2329176.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/23aea5e4-4677-47c6-9151-cf7e49968d0f.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v46-1', color: 'Black', sizes: 'S,M,L,XL', prices: [32,32,32,32], stocks: [15, 12, 8, 6], imageIndex: 0 },


    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
   {
    id: 47,
    name: "Retro Detachable Shearling Patchwork Wide-leg Jeans For Women",
    description: "These retro detachable shearling patchwork wide-leg jeans are a stylish and versatile addition to any wardrobe. Featuring a unique patchwork design and detachable shearling accents, these jeans offer both comfort and fashion-forward appeal. Perfect for casual outings or making a statement at social events.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2026/12/16/03/d92a9527-8910-4528-babb-a1431783801f.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/16/03/28a01129-0527-450f-aba1-59f32313e11c.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/16/03/71c3d275-4a04-4e20-a1ec-bff2ec3273d1.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/16/03/757f8a9f-a36e-43da-b96f-1581cbd95c84.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/16/03/bb5499df-ecaf-4b79-b866-160c839288d3.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/16/03/71c3d275-4a04-4e20-a1ec-bff2ec3273d1.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v47-1', color: 'Black', sizes: 'XS,S,M,L,XL', prices: [72,72,72,72,72], stocks: [15, 12, 8, 6,22], imageIndex: 1 },
      { id: 'v47-2', color: 'Blue', sizes: 'XS,S,M,L,XL', prices: [72,72,72,72,72], stocks: [15, 12, 8, 6,22], imageIndex: 2 },


    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
   {
    id: 48,
    name: "Womens Floral Print Stretchy Waist Leggings",
    description: "These women's floral print stretchy waist leggings are designed for comfort and style. Made from a soft, stretchy fabric, they provide a flattering fit while allowing for ease of movement. The vibrant floral print adds a touch of femininity, making them perfect for casual outings, workouts, or lounging at home.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/21e5c4fd-9abc-4e29-ac59-0bcdf2d5c08e.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/f2a04e13-7aed-4133-8b8d-15484f1c1fe5.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/46b0eaf1-8f86-4c78-b619-22dfae6ac67f.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v48-1', color: 'Default', sizes: 'XS,S,M,L,XL,2XL,3XL,4XL,5XL', prices: [22,24,24,24,24,25,25,25,25], stocks: [15, 12, 8, 6,22,3,4,3,3], imageIndex: 0 },


    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
     {
    id: 49,
    name: "American-Style Street Side-Striped Quick-Dry Casual Pants For Women, Summer Loose And Lazy Style, Slimming Wide-Leg Straight Pants",
    description: "These American-style street side-striped quick-dry casual pants are perfect for summer. Designed with a loose and lazy fit, they offer comfort while maintaining a slimming silhouette. The wide-leg straight cut adds a touch of elegance, making them suitable for both casual outings and relaxed indoor wear.",
    images: [
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/167847da-3966-413a-9801-4b224412af17.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/74e61600-4ff0-410c-b76c-197f17eef9bf.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/2b18f49f-0678-424e-b711-bf0316380901.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/a0530c5c-7913-49ef-b55c-3d51e510a4a8.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/58b1135e-ab35-404e-a3a5-20ac2f2e66d6.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/47f947f7-896a-426b-936a-2f8450b5c8e8.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/c5aa6fea-8bcb-4a3d-b392-30e87e3f250d.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v49-1', color: 'Black', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 1 },
      { id: 'v49-2', color: 'Navy', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 2 },
            { id: 'v49-3', color: 'Moonlight gray', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 3 },
      { id: 'v49-4', color: 'Off white', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 4 },
      { id: 'v49-5', color: 'Rose pink', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 5 },
            { id: 'v49-6', color: 'Yellow', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 6 }




    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
  {
    id: 50,
    name: "Contrast Color Striped Quick-dry Curved Pants For Women, 2026 Summer New High-waisted Loose Slimming Versatile Casual Wide-leg Trousers",
    description: "These contrast color striped quick-dry curved pants are perfect for summer. Designed with a high-waisted fit and loose silhouette, they offer comfort while maintaining a slimming effect. The versatile design makes them suitable for various occasions, from casual outings to relaxed indoor wear.",
    images: [
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/964f9e24-d17b-4758-92e3-cd81d545422c.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/4282b662-a95a-47fd-b40d-068a49e14807.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/98bfadc9-bb82-4f6e-be6e-b0db8db84f1b.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/c17472d8-0a62-4c98-93fb-72b65fae7a46.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/ed09f00a-d4d9-404d-9655-28086cf04abd.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v50-1', color: 'Light gray', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 0 },
      { id: 'v50-2', color: 'Light pink', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 1 },
            { id: 'v50-3', color: 'Navy blue', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 2 },
      { id: 'v50-4', color: 'White', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 3 },
      { id: 'v50-5', color: 'light blue', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 4 },




    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
  {
    id: 51,
    name: "Wide Leg Pants, High Waist, Side Stripe, Drawstring, Sporty Casual, Pull On, All Ages, Christmas, Thanksgiving Outfit Women, Daily Work Travel, Quality Checked",
    description: "These wide leg pants are designed for comfort and style. Featuring a high waist and side stripe detail, they offer a sporty casual look perfect for daily wear, work, travel, or special occasions like Christmas and Thanksgiving. The drawstring waistband ensures a customizable fit, making them suitable for all ages.",
    images: [
      "https://cf.cjdropshipping.com/055291c4-ef3c-45e0-a07e-bd057fb7eb82.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1d8615b3-c6de-4953-839f-15580c8fc262.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/a4e6b159-f0ae-4775-a8d8-fa7747aef464.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/fa42fb3b-36ce-44d6-9446-8fec731ae57a.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/5c35a51b-105e-479e-81db-1c257f55267a.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v51-1', color: 'Black', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 0 },
      { id: 'v51-2', color: 'Coffee', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 1 },
      { id: 'v51-3', color: 'Military green', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 2 },
      { id: 'v51-4', color: 'Mottled gray', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 3 },



    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
     {
    id: 52,
    name: "Hand-painted Spider Denim Shorts Gender-neutral Style For Women",
    description: "These hand-painted spider denim shorts are a unique and stylish addition to any wardrobe. Featuring a gender-neutral design, they offer a comfortable fit and a distinctive hand-painted spider motif that adds an edgy touch to your summer outfits. Perfect for casual wear or making a fashion statement.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/b30683e3-8de9-41b2-b4a9-f4c90ed3df67.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/caed5774-dc89-4914-80f3-7aa042b7de69.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/6cfc5695-1232-4f50-881c-e49c6ac5be58.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/7e6614b0-7e14-41c2-8eae-fd653fed28a3.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/876d1fb3-6097-47ad-9942-5eef6ffc8794.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/b12a7f00-5a6f-4222-9322-3f791a1199c3.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/b5dacde7-94e6-40fe-969b-7300d98338d2.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v52-1', color: 'Gray', sizes: 'XS,S,M,L,XL', prices: [39.99,39.99,39.99,39.99,39.99], stocks: [15, 12, 8, 6,22], imageIndex: 0 },


    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
  {
    id: 53,
    name: "European And American Women's Fashion New Autumn Collection Solid Color Sexy Mesh See-Through Long-Sleeve Backless Jumpsuit Shorts",
    description: "This European and American women's fashion jumpsuit is a stylish addition to any wardrobe. Featuring a solid color design with sexy mesh see-through long sleeves and a backless cut, this jumpsuit is perfect for making a bold fashion statement. Ideal for autumn outings, parties, or special occasions, it combines elegance with a touch of allure.",
    images: [
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/a079abdc-09eb-480a-bcdf-cfe767bda9bc.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/7252f48b-53b3-498c-b394-5c29aa3f17e7.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/bdddc464-3ce3-437b-bb4d-4dc675c50404.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/cbf4c61b-9d71-4b20-8f24-0dcf753b6dd3.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/8cdfb1c3-93ec-47eb-84c2-6afe1343f078.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/899c606e-3f4c-48ef-9a12-08a90f0eaeb9.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v53-1', color: 'Black', sizes: 'S,M,L', prices: [26,26,26], stocks: [15, 12, 8], imageIndex: 0 },


    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
  {
    id: 54,
    name: "European And American Style Corduroy High-Waisted Curved Seam Banana Pants New Autumn And Winter Drapey Loose Wide-Leg Casual Trousers For Women",
    description: "These European and American style corduroy high-waisted curved seam banana pants are a must-have for autumn and winter. Featuring a drapey loose fit and wide-leg design, they offer both comfort and style. The high-waisted cut and curved seams provide a flattering silhouette, making these casual trousers perfect for everyday wear or special occasions.",
    images: [
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/2a95a69c-e48d-44c5-9c89-34d41bd370d8.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/b03ca92d-af52-45c9-98a4-8a26de2edd40.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/57cf3895-a00e-4cce-915a-8d21a044f6d0.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/18a59dd3-66da-4af9-96a4-c85f740bd534.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/2f2e0a76-4eba-49f8-9ed8-3a5ce5e441db.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/733fe0ae-5716-4c30-b186-db3884b289fe.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/e4a11219-8004-4a8d-b348-f21a2e8362e2.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/154bfa99-2340-4664-ba04-e87d2780151e.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/5ef77847-1771-4d02-ac9e-ac932cb361f4.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/8f4d9c87-5a1f-4e6c-808a-c2a21e8c192e.png?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v54-1', color: 'Khaki', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 0 },
      { id: 'v54-2', color: 'Black', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 1 },
      { id: 'v54-3', color: 'Army green', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 2 },
      { id: 'v54-4', color: 'Navy blue', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 3 },
      { id: 'v54-5', color: 'Pink', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 4 },
      { id: 'v54-6', color: 'White', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 5 },
      { id: 'v54-7', color: 'Wine red', sizes: 'S,M,L,XL,2XL', prices: [38,38,38,38,38], stocks: [15, 12, 8, 6,7], imageIndex: 6 },




    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
  {
    id: 55,
    name: "Women's Vintage Camouflage Cargo Pants",
    description: "These women's vintage camouflage cargo pants are designed for a rugged, stylish look. Featuring a classic camouflage pattern and multiple cargo pockets, they offer both functionality and fashion. Perfect for casual outings, outdoor activities, or adding an edgy touch to your everyday wardrobe.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/d8bcf94b-88d3-4215-af20-7364573fec4d.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/b75b0f4f-4d4c-4a52-81af-63c3b97560ea.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/c9e84763-d7fd-4ba2-a3d2-5555ef71d8a1.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/28620826-bef7-494f-9e91-4abc2d44416c.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/0fe7dfbc-e5a7-4672-8e4a-7bbb1433f50f.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/14/09/73adaecd-9473-43eb-842b-5f20bb29b959_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v55-1', color: 'Branch Pattern', sizes: 'XS,S,M,L,XL,2XL', prices: [28,28,28,28,28,28], stocks: [15, 12, 8, 6,7,5], imageIndex: 0 },
      { id: 'v55-2', color: 'White And Gray', sizes: 'XS,S,M,L,XL,2XL', prices: [28,28,28,28,28,28], stocks: [15, 12, 8, 6,7,5], imageIndex: 4 },
      { id: 'v55-3', color: 'Army green', sizes: 'XS,S,M,L,XL,2XL', prices: [28,28,28,28,28,28], stocks: [15, 12, 8, 6,7,5], imageIndex: 2 }



    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
  {
    id: 56,
    name: "Womens Star-print Wide-leg Casual High-street Straight-leg Trousers",
    description: "These women's star-print wide-leg casual high-street straight-leg trousers are a fashionable and comfortable choice for everyday wear. Featuring a playful star print and a relaxed wide-leg fit, they offer both style and ease of movement. Perfect for casual outings, social gatherings, or simply lounging in comfort, these trousers are a versatile addition to any wardrobe.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/6854be18-498c-41ed-aa9f-02c062de2389.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/9e09fb3c-510c-4d82-8c5f-10b6a71c5043.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/45bcb290-85a5-4237-bc5b-3129b60ad8c8.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/quick/product/c4de1003-0a92-4f5d-bc41-785bb07c2933.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/355de294-044f-4a23-9fc4-09d181030c40.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v56-1', color: 'Navy Blue', sizes: 'S,M,L,XL,2XL,3XL', prices: [30,32,32,32,32,32], stocks: [15, 12, 8, 6,7,5], imageIndex: 0 },
      { id: 'v56-2', color: 'Gray', sizes: 'S,M,L,XL,2XL,3XL', prices: [30,32,32,32,32,32], stocks: [15, 12, 8, 6,7,5], imageIndex: 2 }



    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
    {
    id: 57,
    name: "European And American Cross-border Retro Camouflage Multi-pocket Cargo Pants, New Summer Style, Loose Casual Straight Wide-leg Curved Pants",
    description: "These European and American cross-border retro camouflage multi-pocket cargo pants are a trendy addition to any wardrobe. Designed for summer, they feature a loose fit and straight wide-leg cut, providing comfort and style. The multiple pockets add functionality, making them perfect for casual outings or outdoor activities.",
    images: [
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/4244f03f-124d-46c2-b9a6-306f0c47ac77.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/df8636c0-1c7c-49d4-ad08-2f1e32337ab0.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/7691beca-8499-43b2-8d0d-3eda772886c1.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/2e98c954-889c-440b-92c7-8f40a9576f4d.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/f0bc16db-67dd-44b8-8975-2555e46fcc8d.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/e3622a7f-1b5d-4813-b5d4-922960341cd9.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
        { id: 'v57-1', color: 'Army green', sizes: 'S,M,L,XL,2XL', prices: [40,40,40,40,40], stocks: [15, 12, 8, 6,7], imageIndex: 0 },
        { id: 'v57-1', color: 'Grass green camouflage', sizes: 'S,M,L,XL,2XL', prices: [40,40,40,40,40], stocks: [15, 12, 8, 6,7], imageIndex: 2 },
        { id: 'v57-1', color: 'Orange brown camouflage', sizes: 'S,M,L,XL,2XL', prices: [40,40,40,40,40], stocks: [15, 12, 8, 6,7], imageIndex: 3 },
        { id: 'v57-1', color: 'Snow camouflage', sizes: 'S,M,L,XL,2XL', prices: [40,40,40,40,40], stocks: [15, 12, 8, 6,7], imageIndex: 4 },



    ],
    shippingTime: shippingTimes,
    category: "Bottoms",
    gender: "female",
    rating: 4.8
  },
   {
    id: 58,
    name: "Summer New European And American Style Sexy T-Shirt And Skirt Set Women's Two-Piece Set",
    description: "This summer new European and American style sexy T-shirt and skirt set is a chic two-piece outfit for women. The set includes a stylish T-shirt paired with a matching skirt, perfect for casual outings, parties, or beachwear. Designed to offer both comfort and fashion, this ensemble is ideal for creating a trendy summer look.",
    images: [
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/7b5ae3b6-ff07-46b6-a958-dae4452d80b0.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/6c2548f9-01ad-4d81-b473-d34464095b8c.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/e79b39d6-2ceb-4d25-8ea6-8e5257ef6720.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
        { id: 'v58-1', color: 'Army green', sizes: 'S,M,L,XL,2XL', prices: [35,35,35,35,35], stocks: [15, 12, 8, 6,7], imageIndex: 0 },



    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
  {
    id: 59,
    name: "Skirts Tight Dancing Fitness Short Skirts Tide",
    description: "These skirts are designed for tight dancing and fitness activities, offering both style and functionality. The short length and trendy design make them perfect for workouts, dance classes, or casual wear. Made from high-quality materials, they provide comfort and flexibility, allowing for ease of movement during physical activities.",
    images: [
      "https://cf.cjdropshipping.com/2a44ca5a-3699-40bb-82b1-0e14c5cdc697.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/47b1d6e3-7be0-404f-ae1e-e32dd595e60e.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/7cf0865e-d08c-4d1a-a478-8cb9b3587547.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/32d87443-77af-436f-96e8-be0412f4a01f.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/4c93d705-5d9e-4048-9a34-d484e4bfd546.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/db023a04-fe91-4b52-9fb3-2efaeef84eb2.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/24d70d75-fe92-4206-987c-5666b7616dd0.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/6015ca7b-b22a-49ae-b41d-cfb8d5e7cf23.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/b23d1e2a-d368-4c10-8c3b-c151563e2c08.png?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
        { id: 'v59-1', color: 'Khaki', sizes: 'S,M,L', prices: [38,38,38], stocks: [15, 12, 8], imageIndex: 0 },
                { id: 'v59-2', color: 'Black', sizes: 'S,M,L', prices: [38,38,38], stocks: [15, 12, 8], imageIndex: 2 },
        { id: 'v59-3', color: 'Grey', sizes: 'S,M,L', prices: [38,38,38], stocks: [15, 12, 8], imageIndex: 4 },
        { id: 'v59-4', color: 'White', sizes: 'S,M,L', prices: [38,38,38], stocks: [15, 12, 8], imageIndex: 6 },




    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
   {
    id: 60,
    name: "New Skirts, High Waist, A-line Skirts, Are Thin, Plus Size, Mid-length Summer Skirts",
    description: "These new skirts are designed for a flattering fit, featuring a high waist and A-line silhouette that enhances your figure. Made from lightweight materials, they are perfect for summer wear, offering comfort and style. Available in plus sizes and mid-length options, these skirts are versatile for various occasions, from casual outings to more formal events.",
    images: [
      "https://cf.cjdropshipping.com/1622440744523.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1622440744525.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1622440744524.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1622440744505.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1622440744510.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v60-1', color: 'Branch Pattern', sizes: 'XS,S,M,L,XL,2XL,3XL', prices: [32,32,32,32,32,32,32], stocks: [15, 12, 8, 6,7,5,3], imageIndex: 0 },

    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
   {
    id: 61,
    name: "Running Badminton Yoga Skirts Women",
    description: "These running, badminton, and yoga skirts for women are designed for active lifestyles. Made from breathable and flexible materials, they provide comfort and ease of movement during sports and fitness activities. The stylish design makes them suitable for both workouts and casual wear, ensuring you look great while staying active.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2024/05/23/03/4ed114f4-7b07-45a6-834b-2b6551e9a650_trans.jpeg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/17164224/2405230347530320300.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17164224/2405230347560324500.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17164224/2405230347550329300.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17164224/2405230347540325900.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v61-1', color: 'Green Pear', sizes: 'S,M,L,XL', prices: [27,27,27,27], stocks: [15, 12, 8, 6], imageIndex: 0 },
      { id: 'v61-2', color: 'Blue', sizes: 'S,M,L,XL', prices: [27,27,27,27], stocks: [15, 12, 8, 6], imageIndex: 2 },
            { id: 'v61-3', color: 'Black', sizes: 'S,M,L,XL', prices: [27,27,27,27], stocks: [15, 12, 8, 6], imageIndex: 3 },
      { id: 'v61-4', color: 'White', sizes: 'S,M,L,XL', prices: [27,27,27,27], stocks: [15, 12, 8, 6], imageIndex: 3 },

    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
   {
    id: 62,
    name: "Black Lace Up PU Leather Skirts",
    description: "These black lace-up PU leather skirts are a bold and stylish choice for fashion-forward individuals. Featuring a lace-up design and made from high-quality PU leather, they offer a sleek and edgy look. Perfect for nights out, parties, or adding a touch of attitude to your everyday wardrobe, these skirts are versatile and trendy.",
    images: [
      "https://cf.cjdropshipping.com/1622875960642.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1622875960648.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1622875960653.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1622875960649.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1622875960655.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v62-1', color: 'Black', sizes: 'S,M,L,XL,2XL,3XL,4XL,5XL', prices: [21,21,21,21,21,21,21,21], stocks: [15, 12, 8, 6,7,5,1,13], imageIndex: 0 },

    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
   {
    id: 63,
    name: "Women's Fashion Skirts Go With Everything",
    description: "These women's fashion skirts are designed to complement any outfit, making them a versatile addition to your wardrobe. With a timeless design and flattering fit, they can be paired with various tops and accessories for different occasions. Ideal for casual wear, office attire, or special events, these skirts offer both style and comfort.",
    images: [
      "https://cf.cjdropshipping.com/17006976/1727612273150791680.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17006976/1727612273385672704.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17006976/1727612273947709440.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17006976/1727612272911716352.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v63-1', color: 'Black', sizes: 'S,M,L', prices: [27,27,27], stocks: [15, 12, 8], imageIndex: 0 },
      { id: 'v63-2', color: 'Silver', sizes: 'S,M,L', prices: [27,27,27], stocks: [15, 12, 8], imageIndex: 1 },




    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
   {
    id: 64,
    name: "Ladies Skirts Women's Dresses Cross Drawstring Hips",
    description: "These ladies' skirts are designed with a cross drawstring feature that accentuates the hips, offering a flattering and stylish fit. Perfect for casual outings or semi-formal occasions, these skirts combine comfort with fashion-forward design. Made from high-quality materials, they ensure durability and ease of movement.",
    images: [
      "https://cf.cjdropshipping.com/86b46829-c645-4fe9-82c8-fcd3182e10c8.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/cbe4791f-f6cc-4b79-9599-90c065bdc212.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/27f8a391-374b-4651-84e0-6849ab59ea3f.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/38e27fb2-3d3e-4a71-aab6-1b79010c8b11.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/b0edaee0-2042-42ed-b86e-d4001ebf1319.jpg?x-oss-process=image%2Fformat%2Cwebp"
      
    ],
    variants: [
      { id: 'v64-1', color: 'Black', sizes: 'S,M,L', prices: [24,24,24], stocks: [15, 12, 8], imageIndex: 1 },
      { id: 'v64-2', color: 'Khaki', sizes: 'S,M,L', prices: [24,24,24], stocks: [15, 12, 8], imageIndex: 2 },
            { id: 'v64-3', color: 'Red', sizes: 'S,M,L', prices: [24,24,24], stocks: [15, 12, 8], imageIndex: 3 }





    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
     {
    id: 65,
    name: "Bandage Long Skirts Se Split Bandage Skirt Streetwea",
    description: "These bandage long skirts feature a split design, offering a chic and edgy look for streetwear fashion. The bandage style provides a snug fit that accentuates the figure, while the split adds a touch of allure. Perfect for casual outings, parties, or fashion-forward events, these skirts are a versatile addition to any wardrobe.",
    images: [
      "https://cf.cjdropshipping.com/b0a3f956-8345-42ff-865d-a0c01b8dc445.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/5d391c53-bced-430b-abbd-18caa0c6b899.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/693d0c3f-6b39-4981-8f1b-bbe4677a2c23.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/81ef7e74-9baf-4fc4-b72b-96c9ec6a6d03.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v65-1', color: 'Khaki Leopard', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 0 },
      { id: 'v65-2', color: 'Light Khaki Leopard', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 2 },

    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
   {
    id: 66,
    name: "Printed Tie-dyed Mesh Yoga Skirts Women",
    description: "These printed tie-dyed mesh yoga skirts for women are designed for both style and functionality. Featuring a vibrant tie-dye pattern and breathable mesh fabric, they provide comfort and flexibility during yoga sessions or casual wear. The lightweight material allows for ease of movement, making them perfect for workouts, lounging, or adding a pop of color to your everyday wardrobe.",
    images: [
      "https://cf.cjdropshipping.com/17112384/2403240304150322400.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17112384/2403240304150321000.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17112384/2403240304150321500.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17112384/2403240304140329700.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v66-1', color: 'Chestnut', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 0 },
      { id: 'v66-2', color: 'Black', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 1 },
            { id: 'v66-3', color: 'Olive Green', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 2 },
      { id: 'v66-4', color: 'Twilight Rose', sizes: 'S,M,L,XL', prices: [24,24,24,24], stocks: [15, 12, 8, 6], imageIndex: 2 },


    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
  {
    id: 67,
    name: "Summer Women's Fashion Sequin Feather Stitched Short Skirts",
    description: "These summer women's fashion sequin feather stitched short skirts are designed to make a statement. Featuring intricate sequin detailing and feather accents, they offer a glamorous and eye-catching look. Perfect for parties, special occasions, or nights out, these skirts combine style and sophistication, ensuring you stand out in any crowd.",
    images: [
      "https://cf.cjdropshipping.com/6ee7e2f2-bf36-418e-b7fc-c92586d741fb.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/076e7245-3201-4fa3-9d5a-8150d8dc1394.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/466eedcc-f7e0-4add-9eb7-e00ef817be60.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/ccba7e1f-f998-4f67-a828-f250dfbb7631.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v67-1', color: 'Pink', sizes: 'S,M,L,XL', prices: [40,40,40,40], stocks: [15, 12, 8, 6], imageIndex: 0 },
      { id: 'v67-2', color: 'Black', sizes: 'S,M,L,XL', prices: [40,40,40,40], stocks: [15, 12, 8, 6], imageIndex: 2 },

    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
   {
    id: 68,
    name: "Fashion Vacation Women's Clothing Skirts Two-piece Set",
    description: "This fashion vacation women's clothing skirts two-piece set is perfect for a stylish and comfortable summer look. The set includes a matching top and skirt, designed with trendy patterns and lightweight materials. Ideal for beach vacations, casual outings, or summer parties, this ensemble offers both fashion and ease of wear.",
    images: [
      "https://cf.cjdropshipping.com/17200512/2407042356370321100.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17200512/2407042356350329600.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17200512/2407042356360326800.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/17200512/2407042356370327100.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v68-1', color: 'Black', sizes: 'S,M,L,XL', prices: [29,29,29,30], stocks: [15, 12, 8, 6], imageIndex: 0 },

    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
     {
    id: 69,
    name: "Womens Denim Skirts From Europe And The US",
    description: "These women's denim skirts from Europe and the US are a classic wardrobe staple. Featuring a timeless denim design, they offer versatility for various outfits and occasions. Perfect for casual wear, these skirts can be paired with different tops and accessories to create stylish looks for everyday wear or special events.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/8bc43f22-b8f0-4f46-81c6-4c6352ef58e5.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/f2ea1fa6-c2ec-4675-b720-345e1f78f1d5.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/5aa698b6-b328-420e-a933-04fbe7ba2cf2.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/38a9e04a-5318-49da-9e9a-7222fd5bb96a.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/d05fb991-ad2a-4c0e-9905-cbaf83a91ccb.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v69-1', color: 'Blue', sizes: 'S,M,L,XL,2XL,3XL', prices: [49,49,49,50,50,50], stocks: [15, 12, 8, 6,7,5,3], imageIndex: 0 },

    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
     {
    id: 70,
    name: "Spring Retro High Waist Women Irregular Denim Skirts",
    description: "These spring retro high waist women's irregular denim skirts are a fashionable choice for a trendy look. Featuring an irregular hemline and high waist design, they offer a unique silhouette that enhances your style. Perfect for casual outings or semi-formal occasions, these skirts can be paired with various tops and accessories to create chic ensembles.",
    images: [
      "https://cf.cjdropshipping.com/70a76a37-dfd5-46bc-908e-22e440ac2f32.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/9e63cf07-ab41-4897-b601-23fd1079241e.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/4679f6a6-47cf-4b44-8330-608ff8e1a486.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/3d3cb05e-3c12-4bef-915d-792927937508.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v70-1', color: 'Blue', sizes: 'S,M,L,XL', prices: [52,52,52,52], stocks: [15, 12, 8, 6], imageIndex: 0 },

    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
  {
    id: 71,
    name: "Black Goth Aesthetic Pleated Skirts Women Lace Trim Dance",
    description: "These black goth aesthetic pleated skirts for women feature lace trim and are perfect for dance or casual wear. The pleated design adds movement and style, while the lace trim provides a touch of elegance. Ideal for those who love gothic fashion, these skirts can be paired with various tops and accessories to create unique looks.",
    images: [
      "https://cf.cjdropshipping.com/1620182216936.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1620182216980.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1620182216970.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/1620182179857.png?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v71-1', color: 'Black', sizes: 'S,M,L', prices: [25,25,25], stocks: [12, 8, 6], imageIndex: 0 },

    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
       {
    id: 72,
    name: "New European And American Leather Skirts Cross Bow Buttocks",
    description: "These new European and American leather skirts feature a cross bow design that accentuates the buttocks, offering a stylish and edgy look. Made from high-quality leather, they provide a sleek silhouette and are perfect for fashion-forward individuals. Ideal for nights out, parties, or adding a bold statement to your wardrobe, these skirts combine comfort with contemporary style.",
    images: [
      "https://cf.cjdropshipping.com/3a80bddc-c357-419a-9325-c1f7f27a7cd2.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2025/11/15/01/b7a40616-cbb3-4223-b96b-cc5b24902697.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://cf.cjdropshipping.com/3d7406e8-c22f-479d-8e1c-ced00119dabe.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/d5a42076-988c-426a-933f-45bdcd9d8cd7.png?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v72-1', color: 'Black', sizes: 'S,M,L,XL', prices: [30,30,30,30], stocks: [15, 12, 8, 6], imageIndex: 0 },
            { id: 'v72-2', color: 'Yellow A', sizes: 'S,M,L,XL', prices: [30,30,30,30], stocks: [15, 12, 8, 6], imageIndex: 1 },
      { id: 'v72-3', color: 'Yellow B', sizes: 'S,M,L,XL', prices: [30,30,30,30], stocks: [15, 12, 8, 6], imageIndex: 2  },


    ],
    shippingTime: shippingTimes,
    category: "Skirts",
    gender: "female",
    rating: 4.8
  },
    {
    id: 73,
    name: "Men's High-end Breathable Sleeveless Knitted Undershirt For Sports And Fitness",
    description: "This men's high-end breathable sleeveless knitted undershirt is designed for sports and fitness enthusiasts. Made from premium materials, it offers excellent breathability and moisture-wicking properties, keeping you cool and comfortable during workouts. The sleeveless design allows for a full range of motion, making it ideal for various physical activities. Perfect for layering or wearing on its own, this undershirt combines style with functionality.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/fd6e164e-0757-4f32-adfd-b2cc35a83b4a.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/7a9410ab-d645-42a6-9577-f7f520b57002.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/17aec7ac-c25d-4a0a-9533-b3a845c33691.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/a3aa0749-a5fa-4527-a668-50ccbe636f2e.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/1528978d-0dce-496a-b763-833ee24a9e46.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/7e732b0f-c438-4984-9dc4-c4ece958d791.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/09/02/52d2095e-eb04-475d-a2e4-7b0df10b692c_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v73-1', color: 'Apricot', sizes: 'S,M,L,XL,XXL', prices: [30, 30,30,30,30], stocks: [12, 15, 9, 9,8], imageIndex: 0 },
            { id: 'v73-2', color: 'Black', sizes: 'S,M,L,XL,XXL', prices: [30, 30,30,30,30], stocks: [12, 15, 9, 9,8], imageIndex: 3 },
    ],
    shippingTime: shippingTimes,
    category: "T-Shirts",
    gender: "male",
    rating: 4.5
  },
      {
    id: 74,
    name: "Men's Cotton Short Sleeve T-Shirt - European Size Loose Fit White Ink DTG Printed Casual Top",
    description: "This men's cotton short sleeve T-shirt is designed for comfort and style, featuring a loose fit that adheres to European sizing standards. Made from high-quality cotton, it offers breathability and softness, making it ideal for casual wear. The white ink DTG printed design adds a unique touch, allowing you to express your personality while staying comfortable throughout the day.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2026/12/08/01/42f99c6e-f680-4710-aba6-d27763e6ce51.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/08/01/c26eb62f-1b66-452a-a0ef-23156d68ff79.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/b996bc6b-a426-4be4-98a8-5ac8f28628de.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800"
    ],
    variants: [
      { id: 'v74-1', color: 'Apricot', sizes: 'S,M,L,XL,XXL', prices: [26, 26,26,26,26], stocks: [12, 15, 9, 9,8], imageIndex: 0 },
            { id: 'v74-2', color: 'Black', sizes: 'S,M,L,XL,XXL', prices: [26, 26,26,26,26], stocks: [12, 15, 9, 9,8], imageIndex: 1 },
    ],
    shippingTime: shippingTimes,
    category: "T-Shirts",
    gender: "male",
    rating: 4.5
  },
   {
    id: 75,
    name: "Vintage Washed Distressed Faux Two-Piece Long Sleeve T-Shirt - Men's Loose Fit Crew Neck Streetwear Top With Batik Print",
    description: "This vintage washed distressed faux two-piece long sleeve T-shirt is designed for men who appreciate a relaxed and stylish look. Featuring a loose fit and crew neck, it offers comfort and ease of movement. The batik print adds a unique and artistic touch, making it perfect for streetwear fashion. Ideal for casual outings or layering, this T-shirt combines vintage aesthetics with modern comfort.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/3714857f-363d-4036-971f-fed2a0f3476b.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/5576b6fb-f42b-4613-b74d-1c2f755d7d8b.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/85590151-1348-4a96-8212-a1a73e33a3d1.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/2ad4fcf1-635e-47e1-85e1-d826f2e1f674.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/23fae440-b65b-4364-a4c8-ddd3f09b59f9.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v75-1', color: 'Gray', sizes: 'S,M,L,XL,XXL', prices: [30, 30,30,30,30], stocks: [12, 15, 9, 9,8], imageIndex: 0 },
            { id: 'v75-2', color: 'Apricot', sizes: 'S,M,L,XL,XXL', prices: [30, 30,30,30,30], stocks: [12, 15, 9, 9,8], imageIndex: 1 },
      { id: 'v75-3', color: 'Army Green', sizes: 'S,M,L,XL,XXL', prices: [30, 30,30,30,30], stocks: [12, 15, 9, 9,8], imageIndex: 2 },
      { id: 'v75-4', color: 'Black', sizes: 'S,M,L,XL,XXL', prices: [30, 30,30,30,30], stocks: [12, 15, 9, 9,8], imageIndex: 3},
      { id: 'v75-5', color: 'Brown', sizes: 'S,M,L,XL,XXL', prices: [30, 30,30,30,30], stocks: [12, 15, 9, 9,8], imageIndex: 4 },

    ],
    shippingTime: shippingTimes,
    category: "T-Shirts",
    gender: "male",
    rating: 4.5
  },
   {
    id: 76,
    name: "Men's Loose Fit Polyester T-Shirt with Japanese Sakura Print - Casual Streetwear Short Sleeve Top for Daily Wear",
    description: "This men's loose fit polyester T-shirt features a Japanese Sakura print, offering a stylish and casual streetwear look. Made from high-quality polyester, it provides comfort and durability for daily wear. The short sleeve design and loose fit ensure ease of movement, making it perfect for various activities. Ideal for pairing with jeans or shorts, this T-shirt combines fashion with functionality for everyday style.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2026/12/06/01/92c670f8-cc31-4248-9b92-c48c4d0f6d8b.jpg?x-oss-process=image/format,webp,image/resize,m_fill,m_pad,w_800,h_800",
      "https://oss-cf.cjdropshipping.com/product/2026/12/06/01/e1028ef3-96fe-4580-88ab-a0d6d393869c.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/06/01/564f0eb0-c21c-46a5-9d60-e5cbcf0cb342.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/06/01/23275d6b-c485-459f-9580-b5f3f2445dab.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/06/01/c4e4a849-dff7-48a8-86c0-2a35e43bf0ff.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v76-1', color: 'Khaki', sizes: 'S,M,L,XL,XXL', prices: [20, 20,20,20,20], stocks: [12, 15, 9, 9,8], imageIndex: 1 },
            { id: 'v76-2', color: 'White', sizes: 'S,M,L,XL,XXL', prices: [20, 20,20,20,20], stocks: [12, 15, 9, 9,8], imageIndex: 2 },
      { id: 'v76-3', color: 'Green', sizes: 'S,M,L,XL,XXL', prices: [20, 20,20,20,20], stocks: [12, 15, 9, 9,8], imageIndex: 3 },
      { id: 'v76-4', color: 'Black', sizes: 'S,M,L,XL,XXL', prices: [20, 20,20,20,20], stocks: [12, 15, 9, 9,8], imageIndex: 0},
      { id: 'v76-5', color: 'Sky Blue', sizes: 'S,M,L,XL,XXL', prices: [20, 20,20,20,20], stocks: [12, 15, 9, 9,8], imageIndex: 4 },

    ],
    shippingTime: shippingTimes,
    category: "T-Shirts",
    gender: "male",
    rating: 4.5
  },
    {
    id: 77,
    name: "Amazon Cross-border Amazon EBay European And American Men's D Printed T-shirt Round Neck Short Sleeve Graffiti Men's Short Sleeve",
    description: "This Amazon cross-border European and American men's D printed T-shirt features a round neck and short sleeves, showcasing a graffiti-inspired design. Made from high-quality materials, it offers comfort and durability for everyday wear. The unique print adds a touch of urban style, making it perfect for casual outings or streetwear fashion. Ideal for pairing with jeans or shorts, this T-shirt combines contemporary aesthetics with practical wearability.",
    images: [
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/89d043ac-58c4-4d71-9829-a74ab2760f2d.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/6630cdf8-8ee8-4265-924d-12ab9fd666ed.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/eb1969a0-4afa-4661-8b0b-e2e96fff87e0.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/07115ad8-7c8a-42d1-b216-feb4cbbcb44f.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/d41f047a-682f-44a6-b03b-5980e6136a0b.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
      { id: 'v77-1', color: 'White', sizes: 'S,M,L,XL,XXL', prices: [20, 20,20,20,20], stocks: [12, 15, 9, 9,8], imageIndex: 0 },
            { id: 'v77-2', color: 'Black', sizes: 'S,M,L,XL,XXL', prices: [20, 20,20,20,20], stocks: [12, 15, 9, 9,8], imageIndex: 1 },

    ],
    shippingTime: shippingTimes,
    category: "T-Shirts",
    gender: "male",
    rating: 4.5
  },
   {
    id: 78,
    name: "Vintage Distressed Religious Graphic T-Shirt - Men's Casual Short Sleeve Crew Neck Tee Top",
    description: "This vintage distressed religious graphic T-shirt is designed for men who appreciate a casual and stylish look. Featuring a crew neck and short sleeves, it offers comfort and ease of wear. The distressed design and religious graphic print add a unique touch, making it perfect for everyday casual outfits or layering with other pieces. Ideal for pairing with jeans or shorts, this T-shirt combines vintage aesthetics with modern comfort.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2026/12/02/02/6102f65c-1c16-4311-bd0e-418c4cb1a56e.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/02/02/5adfab52-3a33-4659-8ef3-49ef67385851.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/02/02/693d33eb-f17c-4db2-a17c-6b50c01a9151.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/07115ad8-7c8a-42d1-b216-feb4cbbcb44f.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cj-product-center.oss-accelerate.aliyuncs.com/supplier/1688/d41f047a-682f-44a6-b03b-5980e6136a0b.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
            { id: 'v78-1', color: 'Black', sizes: 'S,M,L,XL,XXL,3XL', prices: [26, 26,26,26,26,26], stocks: [12, 15, 9, 9,8,6], imageIndex: 0 },

    ],
    shippingTime: shippingTimes,
    category: "T-Shirts",
    gender: "male",
    rating: 5.0
  },
   {
    id: 79,
    name: "Men's Pure Cotton Straight Fit T-Shirt Loose Casual Short Sleeve Summer Top For Daily Wear",
    description: "This men's pure cotton straight fit T-shirt is designed for comfort and casual style. Made from high-quality cotton, it offers breathability and softness, making it ideal for daily wear during the summer. The loose fit and short sleeves provide ease of movement, ensuring comfort throughout the day. Perfect for pairing with jeans or shorts, this T-shirt combines simplicity with practicality for a relaxed and stylish look.",
    images: [
      "https://cf.cjdropshipping.com/quick/product/ba4b353d-68ca-4398-a657-be5c46e93372.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/59df2acf-f214-4d8f-8a8f-15196b7afdbf.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/8d70f878-e817-4e4c-9eb3-f4d510fa7dc7.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/62231fcb-c000-4d8a-9766-59b803415897.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/e189e077-074e-4240-83eb-6548126f1424.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://cf.cjdropshipping.com/quick/product/4c5398c3-8992-4725-a71d-98fe35886f01.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/05/03/9631178d-5264-4e5e-96d8-cbaa563d4175.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
            { id: 'v79-1', color: 'Beige', sizes: 'XS,S,M,L,XL,XXL', prices: [24, 24,24,24,24,24], stocks: [12, 15, 9, 9,8,6], imageIndex: 0 },
                        { id: 'v79-2', color: 'Black', sizes: 'XS,S,M,L,XL,XXL', prices: [24, 24,24,24,24,24], stocks: [12, 15, 9, 9,8,6], imageIndex: 2 },
            { id: 'v79-3', color: 'White', sizes: 'XS,S,M,L,XL,XXL', prices: [24, 24,24,24,24,24], stocks: [12, 15, 9, 9,8,6], imageIndex: 3 },


    ],
    shippingTime: shippingTimes,
    category: "T-Shirts",
    gender: "male",
    rating: 4.5
  },
  {
    id: 80,
    name: "Men's Retro Henley-Neck Long-Sleeve T-Shirt",
    description: "This men's retro Henley-neck long-sleeve T-shirt combines classic style with modern comfort. Featuring a Henley neckline and long sleeves, it offers a timeless look suitable for various occasions. Made from high-quality materials, it provides warmth and softness, making it ideal for cooler weather. Perfect for layering or wearing on its own, this T-shirt is a versatile addition to any wardrobe, blending vintage aesthetics with everyday practicality.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2026/12/01/03/e28e930c-4956-4012-85ac-6d47bbef4261_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/01/03/1bf6c680-2d0f-40a7-a8aa-c62bf5256d3f_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/01/03/03529373-8308-4844-a2a9-93c797c57400_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/01/03/98b19815-f911-4c02-9a20-90a0dbe0801e_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/01/03/e28e930c-4956-4012-85ac-6d47bbef4261_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/01/03/a0c6ffb9-276f-44d8-a714-07bf3e30bcc7_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/12/01/03/85154992-2fa0-4377-9bc0-94f9bce54012_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
            { id: 'v80-1', color: 'Army Green Camouflage', sizes: 'M,L,XL,XXL,3XL', prices: [52, 52,52,52,52], stocks: [12, 15, 9, 9,8], imageIndex: 0 },
            { id: 'v80-2', color: 'Card Green Camouflage', sizes: 'M,L,XL,XXL,3XL', prices: [52, 52,52,52,52], stocks: [12, 15, 9, 9,8], imageIndex: 1 },
            { id: 'v80-3', color: 'Gray Green Camouflage', sizes: 'M,L,XL,XXL,3XL', prices: [52, 52,52,52,52], stocks: [12, 15, 9, 9,8], imageIndex: 2 },


    ],
    shippingTime: shippingTimes,
    category: "T-Shirts",
    gender: "male",
    rating: 4.5
  },
     {
    id: 81,
    name: "Men's American-style Streetwear Loose-fit Crewneck Drop-shoulder Long-sleeve Top",
    description: "This men's American-style streetwear loose-fit crewneck drop-shoulder long-sleeve top is designed for a relaxed and trendy look. Featuring a loose fit, crewneck design, and drop shoulders, it offers comfort and style for casual wear. Made from high-quality materials, it provides warmth and softness, making it suitable for various occasions. Perfect for pairing with jeans or joggers, this long-sleeve top combines contemporary streetwear aesthetics with everyday practicality.",
    images: [
      "https://oss-cf.cjdropshipping.com/product/2026/11/28/07/2210745a-fe66-43e8-b780-64cfc3edbfb3_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/11/28/07/84d67e9c-28ba-4e76-8c31-06dcdeedcf2d_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/11/28/07/8568df31-725e-4e19-b478-91a0f6f40eb7_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/11/28/07/9b9d272a-aa5c-4776-ba0f-7c54909ed147_trans.jpeg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/11/28/07/f43ecb01-b953-4dd4-9361-ffa0cee3c0e1.jpg?x-oss-process=image%2Fformat%2Cwebp",
      "https://oss-cf.cjdropshipping.com/product/2026/11/28/07/f43ecb01-b953-4dd4-9361-ffa0cee3c0e1.jpg?x-oss-process=image%2Fformat%2Cwebp"
    ],
    variants: [
            { id: 'v81-1', color: 'Black', sizes: 'S,M,L,XL,XXL', prices: [44, 44,44,44,44], stocks: [12, 15, 9, 9,8,6], imageIndex: 0 },

    ],
    shippingTime: shippingTimes,
    category: "T-Shirts",
    gender: "male",
    rating: 5.0
  },
];
