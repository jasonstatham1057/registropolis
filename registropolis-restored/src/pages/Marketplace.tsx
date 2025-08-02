import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Heart, ShoppingCart, Star, MapPin, Plus } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const products = [
    {
      id: 1,
      title: "iPhone 14 Pro Max",
      price: "$899",
      originalPrice: "$1,099",
      category: "Electronics",
      seller: "TechDeals",
      rating: 4.8,
      reviews: 124,
      location: "San Francisco, CA",
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
      condition: "Like New",
      shipping: "Free Shipping"
    },
    {
      id: 2,
      title: "Vintage Leather Sofa",
      price: "$450",
      category: "Furniture",
      seller: "HomeStyle",
      rating: 4.6,
      reviews: 89,
      location: "New York, NY",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      condition: "Good",
      shipping: "Local Pickup"
    },
    {
      id: 3,
      title: "Mountain Bike - Trek X-Caliber",
      price: "$650",
      originalPrice: "$800",
      category: "Sports",
      seller: "BikeShop",
      rating: 4.9,
      reviews: 67,
      location: "Denver, CO",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop",
      condition: "Excellent",
      shipping: "$25 Shipping"
    },
    {
      id: 4,
      title: "Designer Handbag",
      price: "$120",
      category: "Fashion",
      seller: "LuxuryFinds",
      rating: 4.7,
      reviews: 156,
      location: "Los Angeles, CA",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=300&fit=crop",
      condition: "Like New",
      shipping: "Free Shipping"
    },
    {
      id: 5,
      title: "Gaming Setup - Complete",
      price: "$1,200",
      category: "Electronics",
      seller: "GameZone",
      rating: 4.5,
      reviews: 43,
      location: "Austin, TX",
      image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop",
      condition: "Good",
      shipping: "$50 Shipping"
    },
    {
      id: 6,
      title: "Organic Honey - Local",
      price: "$25",
      category: "Food",
      seller: "FarmFresh",
      rating: 5.0,
      reviews: 234,
      location: "Portland, OR",
      image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=300&fit=crop",
      condition: "New",
      shipping: "Local Delivery"
    }
  ];

  const categories = ["all", "Electronics", "Furniture", "Sports", "Fashion", "Food", "Books", "Toys"];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return parseInt(a.price.replace(/[^0-9]/g, '')) - parseInt(b.price.replace(/[^0-9]/g, ''));
      case "price-high":
        return parseInt(b.price.replace(/[^0-9]/g, '')) - parseInt(a.price.replace(/[^0-9]/g, ''));
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Marketplace</h1>
          <p className="text-muted-foreground text-lg">
            Buy and sell products in your local community
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat === "all" ? "All Categories" : cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>

              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Sell Item
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                >
                  <Heart className="w-4 h-4" />
                </Button>
                <Badge className="absolute top-2 left-2" variant="secondary">
                  {product.condition}
                </Badge>
              </div>
              
              <CardContent className="p-4">
                <div className="mb-2">
                  <Badge variant="outline" className="mb-2">
                    {product.category}
                  </Badge>
                  <h3 className="font-semibold text-lg mb-1 line-clamp-2">{product.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium ml-1">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.reviews} reviews)
                  </span>
                </div>
                
                <div className="text-sm text-muted-foreground mb-2">
                  Sold by <span className="font-medium">{product.seller}</span>
                </div>
                
                <div className="flex items-center text-muted-foreground mb-3">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{product.location}</span>
                </div>
                
                <div className="text-sm text-green-600 mb-4">
                  {product.shipping}
                </div>
                
                <div className="flex gap-2">
                  <Button className="flex-1">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Buy Now
                  </Button>
                  <Button variant="outline">Message</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No products found matching your criteria.</p>
            <Button className="mt-4">
              <Plus className="w-4 h-4 mr-2" />
              List Your First Item
            </Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Marketplace;

