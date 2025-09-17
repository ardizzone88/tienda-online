export const translations = {
  es: {
    // Header
    brand: "TiendaPro",
    products: "Productos",
    categories: "Categorías",
    searchPlaceholder: "Buscar productos...",
    myProfile: "Mi Perfil",
    logout: "Cerrar Sesión",
    login: "Iniciar Sesión",
    cart: "Carrito",

    toggleTheme: "Cambiar tema",
    lightMode: "Modo Claro",
    darkMode: "Modo Oscuro",
    systemMode: "Sistema",

    // Home page
    heroTitle: "Descubre los Mejores Productos",
    heroSubtitle:
      "Encuentra todo lo que necesitas en nuestra tienda online. Calidad garantizada y envío rápido a todo el país.",
    viewProducts: "Ver Productos",
    exploreCategories: "Explorar Categorías",
    featuredProducts: "Productos Destacados",
    viewAll: "Ver Todos",
    addToCart: "Agregar al Carrito",
    outOfStock: "Sin Stock",
    stock: "Stock",

    // Product details
    price: "Precio",
    description: "Descripción",
    inStock: "En Stock",

    // Product names and descriptions (Spanish)
    productNames: {
      "1": "Smartphone Premium",
      "2": "Laptop Gaming",
      "3": "Auriculares Inalámbricos",
      "4": "Smartwatch",
      "5": "Tablet Pro",
      "6": "Cámara Digital",
      "7": "Consola de Videojuegos",
      "8": "Monitor 4K",
    },
    productDescriptions: {
      "1": "Smartphone de última generación con cámara profesional y pantalla OLED",
      "2": "Laptop para gaming con procesador de alta gama y tarjeta gráfica dedicada",
      "3": "Auriculares premium con cancelación activa de ruido y sonido Hi-Fi",
      "4": "Reloj inteligente con monitor de salud y GPS integrado",
      "5": "Tablet profesional para creativos con stylus incluido",
      "6": "Cámara digital profesional con lente intercambiable",
      "7": "Consola de nueva generación con gráficos 4K",
      "8": "Monitor 4K UHD de 27 pulgadas para profesionales",
    },
    productCategories: {
      Electrónicos: "Electrónicos",
      Computadoras: "Computadoras",
      Audio: "Audio",
      Wearables: "Wearables",
      Tablets: "Tablets",
      Fotografía: "Fotografía",
      Gaming: "Gaming",
      Monitores: "Monitores",
    },

    // Cart
    cartTitle: "Carrito de Compras",
    emptyCart: "Tu carrito está vacío",
    continueShopping: "Continuar Comprando",
    proceedToCheckout: "Proceder al Pago",
    total: "Total",
    quantity: "Cantidad",
    remove: "Eliminar",

    // Auth
    email: "Correo Electrónico",
    password: "Contraseña",
    signUp: "Registrarse",
    signIn: "Iniciar Sesión",
    forgotPassword: "¿Olvidaste tu contraseña?",

    // Admin
    adminDashboard: "Panel de Administración",
    manageProducts: "Gestionar Productos",
    manageOrders: "Gestionar Pedidos",

    // Common
    loading: "Cargando...",
    error: "Error",
    success: "Éxito",
    cancel: "Cancelar",
    save: "Guardar",
    edit: "Editar",
    delete: "Eliminar",
  },
  en: {
    // Header
    brand: "TiendaPro",
    products: "Products",
    categories: "Categories",
    searchPlaceholder: "Search products...",
    myProfile: "My Profile",
    logout: "Logout",
    login: "Login",
    cart: "Cart",

    toggleTheme: "Toggle theme",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
    systemMode: "System",

    // Home page
    heroTitle: "Discover the Best Products",
    heroSubtitle: "Find everything you need in our online store. Guaranteed quality and fast shipping nationwide.",
    viewProducts: "View Products",
    exploreCategories: "Explore Categories",
    featuredProducts: "Featured Products",
    viewAll: "View All",
    addToCart: "Add to Cart",
    outOfStock: "Out of Stock",
    stock: "Stock",

    // Product details
    price: "Price",
    description: "Description",
    inStock: "In Stock",

    // Product names and descriptions (English)
    productNames: {
      "1": "Premium Smartphone",
      "2": "Gaming Laptop",
      "3": "Wireless Headphones",
      "4": "Smartwatch",
      "5": "Pro Tablet",
      "6": "Digital Camera",
      "7": "Gaming Console",
      "8": "4K Monitor",
    },
    productDescriptions: {
      "1": "Latest generation smartphone with professional camera and OLED display",
      "2": "Gaming laptop with high-end processor and dedicated graphics card",
      "3": "Premium headphones with active noise cancellation and Hi-Fi sound",
      "4": "Smart watch with health monitor and integrated GPS",
      "5": "Professional tablet for creatives with stylus included",
      "6": "Professional digital camera with interchangeable lens",
      "7": "Next generation console with 4K graphics",
      "8": "27-inch 4K UHD monitor for professionals",
    },
    productCategories: {
      Electrónicos: "Electronics",
      Computadoras: "Computers",
      Audio: "Audio",
      Wearables: "Wearables",
      Tablets: "Tablets",
      Fotografía: "Photography",
      Gaming: "Gaming",
      Monitores: "Monitors",
    },

    // Cart
    cartTitle: "Shopping Cart",
    emptyCart: "Your cart is empty",
    continueShopping: "Continue Shopping",
    proceedToCheckout: "Proceed to Checkout",
    total: "Total",
    quantity: "Quantity",
    remove: "Remove",

    // Auth
    email: "Email",
    password: "Password",
    signUp: "Sign Up",
    signIn: "Sign In",
    forgotPassword: "Forgot your password?",

    // Admin
    adminDashboard: "Admin Dashboard",
    manageProducts: "Manage Products",
    manageOrders: "Manage Orders",

    // Common
    loading: "Loading...",
    error: "Error",
    success: "Success",
    cancel: "Cancel",
    save: "Save",
    edit: "Edit",
    delete: "Delete",
  },
} as const

export type Language = keyof typeof translations
export type TranslationKey = keyof typeof translations.es
