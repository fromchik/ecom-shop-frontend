import {
  ClockFading,
  FacebookIcon,
  Headset,
  House,
  Icon,
  InstagramIcon,
  LayoutList,
  LinkedinIcon,
  Mail,
  MapPin,
  Phone,
  Send,
  SquarePen,
  SquarePlus,
  TwitterIcon,
} from "lucide-react";

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Seller", href: "/store", adminOnly: true },
  { name: "Admin", href: "/admin", adminOnly: true },
];

export const infiniteButtons = [
  "Headphones",
  "Decoration",
  "Speakers",
  "Earbuds",
  "Mouse",
  "Watch",
  "Headphones",
  "Decoration",
  "Speakers",
  "Earbuds",
  "Mouse",
  "Watch",
];

export const ourSpecifications = [
  {
    title: "Free Shipping",
    discription:
      "Enjoy fast, free delivery on every order no conditions, just reliable doorstep.",
    icon: Send,
    color: "#05DF72",
  },
  {
    title: "7 Days easy Return",
    discription: "Change your mind? No worries. Return any item within 7 days.",
    icon: ClockFading,
    color: "#FF8904",
  },
  {
    title: "24/7 Customer Support",
    discription:
      "We're here for you. Get expert help with our customer support.",
    icon: Headset,
    color: "#A684FF",
  },
];

export const footerLinksButtons = [
  { icon: FacebookIcon, href: "https://www.facebook.com/" },
  { icon: InstagramIcon, href: "https://www.instagram.com/" },
  { icon: TwitterIcon, href: "https://twitter.com/" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/" },
];

export const footerProducts = [
  "Earphones",
  "Headphones",
  "Smartphones",
  "laptops",
];

export const footerWebsite = [
  "Home",
  "Privacy Policy",
  "Become Plus Member",
  "Create Your Store",
];

export const footerContacts = [
  { icon: Mail, info: "+1-212-456-7890" },
  { icon: Phone, info: "shurikgavnuk@gmail.com" },
  { icon: MapPin, info: "794 Francisco, 94102" },
];

export const storeSidebarLinks = [
  { Icon: House, name: "Dashboard", href: "/store" },
  { Icon: SquarePlus, name: "Add Product", href: "/store/add-product" },
  { Icon: SquarePen, name: "Manage Product", href: "/store/manage-product" },
  { Icon: LayoutList, name: "Orders", href: "/store/orders" },
];

export const productCategories = [ 
  'Electronics',
  'Clothing',
  'Home',
  'Beauty',
  'Sports',
  'Toys',
  'Health',
  'Grocery',
  'Books',
  'Jewelry',
  'Furniture',
  'Automotive',
  'Garden',
]