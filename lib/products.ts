export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  compareAt: number;
  rating: string;
  reviews: number;
  image: string;
  tag?: string;
};

export const products: Product[] = [
  { id: "solitaire-flower-mangalsutra", name: "Solitaire Flower Mangalsutra", category: "Mangalsutra", price: 699, compareAt: 1199, rating: "4.9", reviews: 126, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85", tag: "BESTSELLER" },
  { id: "ahana-black-beads", name: "Ahana Minimal Black Beads", category: "Mangalsutra", price: 699, compareAt: 1199, rating: "4.8", reviews: 84, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85", tag: "EVERYDAY ICON" },
  { id: "emily-classic-mangalsutra", name: "Emily Classic Mangalsutra", category: "Mangalsutra", price: 699, compareAt: 1099, rating: "4.9", reviews: 73, image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85" },
  { id: "anamika-gold-bangles", name: "Anamika Gold Bangles · Set of 2", category: "Bangles", price: 699, compareAt: 1399, rating: "4.8", reviews: 43, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85", tag: "SET OF 2" },
  { id: "niharika-bridal-bangles", name: "Niharika Bridal AD Bangles", category: "Bangles", price: 899, compareAt: 1799, rating: "4.9", reviews: 58, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=85", tag: "OCCASION EDIT" },
  { id: "aishani-emerald-necklace", name: "Aishani Emerald Necklace Set", category: "Necklaces", price: 1399, compareAt: 2199, rating: "4.9", reviews: 32, image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=900&q=85" },
  { id: "evil-eye-bracelet", name: "Evil Eye Charm Bracelet", category: "Bracelets", price: 499, compareAt: 999, rating: "4.7", reviews: 91, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85" },
  { id: "solitaire-promise-ring", name: "Solitaire Promise Ring", category: "Rings", price: 449, compareAt: 899, rating: "4.8", reviews: 67, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85", tag: "GIFT READY" },
];

export const collections = [
  { name: "Mangalsutras", label: "A modern heirloom", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85", count: "From ₹699" },
  { name: "Bangles", label: "Made to be remembered", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85", count: "Sets from ₹699" },
  { name: "Necklaces", label: "A little more luminous", image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85", count: "Explore the edit" },
  { name: "Earrings", label: "The finishing touch", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85", count: "From ₹399" },
];
