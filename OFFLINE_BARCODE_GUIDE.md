# Offline Barcode Images Guide - 3M Store

## How to Store Barcode Images Offline

### Step 1: Create a Folder for Barcode Images

Create a folder in your `public` directory:

```
my-app/
├── public/
│   ├── barcodes/          ← Create this folder
│   │   ├── product-1-barcode.png
│   │   ├── product-2-barcode.png
│   │   └── ...
│   └── ...
```

### Step 2: Add Your Barcode Images

1. Generate barcode images using any barcode generator tool
2. Save them as PNG or JPG files
3. Name them consistently (e.g., `product-{id}-barcode.png`)
4. Place them in the `public/barcodes/` folder

### Step 3: Use Offline Barcodes in Your Code

#### Option A: Direct Image Path (Recommended)

```jsx
// In your product component
<Image
  src="/barcodes/product-1-barcode.png"
  alt="Product Barcode"
  width={200}
  height={100}
/>
```

#### Option B: Dynamic Barcode Path

```jsx
// If you have product ID
<Image
  src={`/barcodes/product-${productId}-barcode.png`}
  alt={`Barcode for ${productName}`}
  width={200}
  height={100}
/>
```

#### Option C: Store Barcode Path in Database

Add a `barcodeImage` field to your Product model:

```javascript
// In src/models/Product.js
const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  // ... other fields
  barcodeImage: {
    type: String,
    default: '/barcodes/default-barcode.png'
  }
});
```

Then use it in your component:

```jsx
<Image
  src={product.barcodeImage}
  alt="Product Barcode"
  width={200}
  height={100}
/>
```

### Step 4: Generate Barcode Images

You can use these free online tools to generate barcodes:

1. **Barcode Generator**: https://barcode.tec-it.com/en
2. **Free Barcode Generator**: https://www.barcodesinc.com/generator/index.php
3. **Online Barcode Generator**: https://www.barcodesinc.com/generator/index.php

### Step 5: Barcode Naming Convention

Use a consistent naming pattern:

```
barcodes/
├── product-001-barcode.png
├── product-002-barcode.png
├── product-003-barcode.png
├── smartwatch-pro-barcode.png
├── earbuds-x1-barcode.png
└── default-barcode.png  ← Fallback image
```

### Example: Complete Product Card with Offline Barcode

```jsx
import Image from 'next/image';

export function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Image
        src={product.images[0]}
        alt={product.name}
        width={300}
        height={300}
      />
      <h3>{product.name}</h3>
      <p>Rs. {product.price}</p>
      
      {/* Offline Barcode Image */}
      <div className="barcode-container">
        <Image
          src={product.barcodeImage || '/barcodes/default-barcode.png'}
          alt={`Barcode for ${product.name}`}
          width={200}
          height={80}
          className="object-contain"
        />
      </div>
    </div>
  );
}
```

### Step 6: Update Product Model (Optional)

If you want to store barcode paths in the database:

```javascript
// src/models/Product.js
import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  description: String,
  category: String,
  images: [String],
  barcodeImage: {
    type: String,
    default: '/barcodes/default-barcode.png'
  },
  // ... other fields
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
```

### Step 7: Seed Database with Barcode Paths

Update your seed script to include barcode paths:

```javascript
// src/scripts/seedDatabase.js
const products = [
  {
    name: 'Smart Watch Pro',
    price: 15000,
    barcodeImage: '/barcodes/smartwatch-pro-barcode.png',
    // ... other fields
  },
  // ... more products
];
```

## Benefits of Offline Barcodes

✅ **No API calls** - Faster loading
✅ **Works offline** - No internet required for barcodes
✅ **Consistent** - Same barcode every time
✅ **Cost effective** - No barcode API fees
✅ **Reliable** - No external service dependencies

## Tips

1. **Image Size**: Keep barcode images small (under 50KB) for fast loading
2. **Format**: Use PNG for best quality, JPG for smaller size
3. **Resolution**: 300 DPI is sufficient for barcodes
4. **Backup**: Keep a backup of all barcode images
5. **Default Image**: Always have a default barcode fallback

## Folder Structure Example

```
my-app/
├── public/
│   ├── barcodes/
│   │   ├── default-barcode.png
│   │   ├── product-001-barcode.png
│   │   ├── product-002-barcode.png
│   │   ├── product-003-barcode.png
│   │   ├── smartwatch-pro-barcode.png
│   │   ├── earbuds-x1-barcode.png
│   │   ├── powerbank-20k-barcode.png
│   │   └── headphones-studio-barcode.png
│   └── ...
└── ...
```

## Quick Start

1. Create `public/barcodes/` folder
2. Generate barcode images for your products
3. Save them with consistent names
4. Use `/barcodes/filename.png` in your Image components
5. Done! Your barcodes are now offline and fast! 🎉
