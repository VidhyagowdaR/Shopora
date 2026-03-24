import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'shopora.settings')
django.setup()

from products.models import Product

products = [
    # MEN'S FASHION
    # TO ✅
{ "name": "Casual Denim Jacket", "price": 999, "category": "Mens Fashion", "rating": 4, "stock": 10, "description": "Premium casual denim jacket", "image": "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?w=400" },
    { "name": "Men's Polo Shirt",       "price": 699,  "category": "Mens Fashion",    "rating": 4, "image": "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&q=80", "description": "Classic men's polo shirt",         "stock": 15 },
    { "name": "Winter Jacket",          "price": 2499, "category": "Mens Fashion",    "rating": 5, "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80", "description": "Warm winter jacket for cold days", "stock": 8  },
    { "name": "Men's Formal Shirt",     "price": 899,  "category": "Mens Fashion",    "rating": 4, "image": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&q=80", "description": "Elegant formal shirt for office",  "stock": 12 },
    { "name": "Men's Chino Pants",      "price": 1199, "category": "Mens Fashion",    "rating": 4, "image": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80", "description": "Comfortable chino pants",          "stock": 10 },
    { "name": "Men's Hoodie",           "price": 1499, "category": "Mens Fashion",    "rating": 5, "image": "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80",   "description": "Cozy hoodie for casual wear",      "stock": 20 },
    { "name": "Men's Leather Belt",     "price": 599,  "category": "Mens Fashion",    "rating": 4, "image": "https://images.unsplash.com/photo-1624222247344-550fb60fe8ff?w=400&q=80", "description": "Genuine leather belt",             "stock": 25 },

    # WOMEN'S FASHION
    { "name": "Elegant White Dress",    "price": 1299, "category": "Womens Fashion",  "rating": 5, "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80", "description": "Elegant white dress for occasions","stock": 10 },
    { "name": "Summer Top Fashion",     "price": 499,  "category": "Womens Fashion",  "rating": 5, "image": "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80", "description": "Trendy summer top",                "stock": 15 },
    { "name": "Floral Midi Dress",      "price": 1499, "category": "Womens Fashion",  "rating": 5, "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80", "description": "Beautiful floral midi dress",      "stock": 8  },
    { "name": "Women's Blazer",         "price": 2199, "category": "Womens Fashion",  "rating": 5, "image": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80", "description": "Professional women's blazer",      "stock": 12 },
    { "name": "Women's Kurti",          "price": 799,  "category": "Womens Fashion",  "rating": 4, "image": "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80", "description": "Traditional women's kurti",        "stock": 20 },
    { "name": "Women's Denim Skirt",    "price": 999,  "category": "Womens Fashion",  "rating": 4, "image": "https://images.unsplash.com/photo-1570976447640-ac859083963f?w=400&q=80", "description": "Stylish denim skirt",              "stock": 10 },
    { "name": "Women's Trench Coat",    "price": 2999, "category": "Womens Fashion",  "rating": 5, "image": "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=400&q=80",   "description": "Classic women's trench coat",      "stock": 6  },

    # ACCESSORIES
    { "name": "Running Sneakers",       "price": 799,  "category": "Accessories",     "rating": 4, "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",   "description": "Comfortable running sneakers",     "stock": 15 },
    { "name": "Leather Handbag",        "price": 1799, "category": "Accessories",     "rating": 4, "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",   "description": "Premium leather handbag",          "stock": 8  },
    { "name": "Wireless Headphones",    "price": 1999, "category": "Accessories",     "rating": 4, "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", "description": "High quality wireless headphones", "stock": 10 },
    { "name": "Sports Watch",           "price": 3999, "category": "Accessories",     "rating": 5, "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", "description": "Durable sports watch",             "stock": 12 },
    { "name": "Sunglasses",             "price": 899,  "category": "Accessories",     "rating": 4, "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80", "description": "Stylish UV protection sunglasses", "stock": 20 },
    { "name": "Travel Backpack",        "price": 1599, "category": "Accessories",     "rating": 5, "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",   "description": "Spacious travel backpack",         "stock": 10 },
    { "name": "Canvas Sneakers",        "price": 999,  "category": "Accessories",     "rating": 4, "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80", "description": "Classic canvas sneakers",          "stock": 15 },
    { "name": "Wallet",                 "price": 699,  "category": "Accessories",     "rating": 4, "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80", "description": "Slim leather wallet",              "stock": 25 },

    # NEW ARRIVALS
    { "name": "Oversized Sweatshirt",   "price": 1299, "category": "New Arrivals",    "rating": 5, "image": "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=400&q=80", "description": "Trendy oversized sweatshirt",      "stock": 10 },
    { "name": "Printed Joggers",        "price": 899,  "category": "New Arrivals",    "rating": 4, "image": "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&q=80",   "description": "Comfortable printed joggers",      "stock": 12 },
    { "name": "Crop Jacket",            "price": 1799, "category": "New Arrivals",    "rating": 5, "image": "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&q=80",   "description": "Trendy crop jacket",               "stock": 8  },
]

# Delete existing products first
Product.objects.all().delete()
print('🗑️ Cleared existing products')

# Add all products
for p in products:
    Product.objects.create(**p)
    print(f'✅ Added: {p["name"]}')

print(f'\n🎉 Successfully added {len(products)} products!')