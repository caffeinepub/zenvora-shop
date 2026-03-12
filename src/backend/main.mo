import Array "mo:core/Array";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Nat "mo:core/Nat";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    imageUrl : Text;
    affiliateLink : Text;
    category : Text;
    isFeatured : Bool;
    isDeal : Bool;
    discountPercent : Nat;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.id, product2.id);
    };
  };

  let products = Map.empty<Nat, Product>();

  var nextProductId = 1;

  let categories = [
    "Smartwatches",
    "Earbuds",
    "Accessories",
    "Smart Home",
    "Gadgets",
  ];

  public func initialize() : async () {
    if (products.isEmpty()) {
      await addSampleProducts();
    };
  };

  func addSampleProducts() : async () {
    let sampleProducts = [
      {
        name = "Zenvora Smartwatch X1";
        description = "Fitness tracker with heart rate monitor";
        price = 99.99;
        imageUrl = "https://zenvora.com/images/smartwatchx1.png";
        affiliateLink = "https://zenvora.com/smartwatchx1";
        category = "Smartwatches";
        isFeatured = true;
        isDeal = false;
        discountPercent = 0;
      },
      {
        name = "Zenvora Noise Cancelling Earbuds";
        description = "Wireless earbuds with long battery life";
        price = 59.99;
        imageUrl = "https://zenvora.com/images/earbuds.png";
        affiliateLink = "https://zenvora.com/earbuds";
        category = "Earbuds";
        isFeatured = true;
        isDeal = true;
        discountPercent = 20;
      },
      {
        name = "Zenvora Smart Light Bulb";
        description = "WiFi enabled color changing bulb";
        price = 14.99;
        imageUrl = "https://zenvora.com/images/bulb.png";
        affiliateLink = "https://zenvora.com/bulb";
        category = "Smart Home";
        isFeatured = false;
        isDeal = true;
        discountPercent = 10;
      },
      {
        name = "Zenvora Wireless Charging Pad";
        description = "Fast charging for smartphones";
        price = 19.99;
        imageUrl = "https://zenvora.com/images/chargingpad.png";
        affiliateLink = "https://zenvora.com/chargingpad";
        category = "Accessories";
        isFeatured = true;
        isDeal = false;
        discountPercent = 0;
      },
      {
        name = "Zenvora Bluetooth Tracker";
        description = "Track keys, wallet, and more";
        price = 24.99;
        imageUrl = "https://zenvora.com/images/tracker.png";
        affiliateLink = "https://zenvora.com/tracker";
        category = "Gadgets";
        isFeatured = false;
        isDeal = true;
        discountPercent = 15;
      },
      {
        name = "Zenvora Smart Thermostat";
        description = "Remote temperature control";
        price = 129.99;
        imageUrl = "https://zenvora.com/images/thermostat.png";
        affiliateLink = "https://zenvora.com/thermostat";
        category = "Smart Home";
        isFeatured = true;
        isDeal = false;
        discountPercent = 0;
      },
      {
        name = "Zenvora Fitness Tracker Band";
        description = "Track steps, sleep, and more";
        price = 39.99;
        imageUrl = "https://zenvora.com/images/fitnessband.png";
        affiliateLink = "https://zenvora.com/fitnessband";
        category = "Accessories";
        isFeatured = false;
        isDeal = false;
        discountPercent = 0;
      },
      {
        name = "Zenvora Smart Scale";
        description = "Body composition analysis";
        price = 49.99;
        imageUrl = "https://zenvora.com/images/scale.png";
        affiliateLink = "https://zenvora.com/scale";
        category = "Smart Home";
        isFeatured = true;
        isDeal = true;
        discountPercent = 25;
      },
      {
        name = "Zenvora Smart Plug";
        description = "Remote control for appliances";
        price = 19.99;
        imageUrl = "https://zenvora.com/images/smartplug.png";
        affiliateLink = "https://zenvora.com/smartplug";
        category = "Smart Home";
        isFeatured = false;
        isDeal = false;
        discountPercent = 0;
      },
      {
        name = "Zenvora Smartwatch Sport";
        description = "Rugged watch for outdoors";
        price = 149.99;
        imageUrl = "https://zenvora.com/images/smartwatchsport.png";
        affiliateLink = "https://zenvora.com/smartwatchsport";
        category = "Smartwatches";
        isFeatured = true;
        isDeal = true;
        discountPercent = 10;
      },
      {
        name = "Zenvora Earbuds Pro";
        description = "Premium sound with ANC";
        price = 99.99;
        imageUrl = "https://zenvora.com/images/earbudspro.png";
        affiliateLink = "https://zenvora.com/earbudspro";
        category = "Earbuds";
        isFeatured = false;
        isDeal = true;
        discountPercent = 15;
      },
      {
        name = "Zenvora Portable Speaker";
        description = "Waterproof Bluetooth speaker";
        price = 34.99;
        imageUrl = "https://zenvora.com/images/speaker.png";
        affiliateLink = "https://zenvora.com/speaker";
        category = "Gadgets";
        isFeatured = true;
        isDeal = false;
        discountPercent = 0;
      },
    ];

    for (p in sampleProducts.values()) {
      addProductInternal(p);
    };
  };

  public shared ({ caller }) func addProduct(
    name : Text,
    description : Text,
    price : Float,
    imageUrl : Text,
    affiliateLink : Text,
    category : Text,
    isFeatured : Bool,
    isDeal : Bool,
    discountPercent : Nat,
  ) : async Nat {
    validateCategory(category);
    let product = {
      name;
      description;
      price;
      imageUrl;
      affiliateLink;
      category;
      isFeatured;
      isDeal;
      discountPercent;
    };
    addProductInternal(product);
    nextProductId - 1;
  };

  func addProductInternal(product : {
    name : Text;
    description : Text;
    price : Float;
    imageUrl : Text;
    affiliateLink : Text;
    category : Text;
    isFeatured : Bool;
    isDeal : Bool;
    discountPercent : Nat;
  }) {
    let newProduct : Product = {
      id = nextProductId;
      name = product.name;
      description = product.description;
      price = product.price;
      imageUrl = product.imageUrl;
      affiliateLink = product.affiliateLink;
      category = product.category;
      isFeatured = product.isFeatured;
      isDeal = product.isDeal;
      discountPercent = product.discountPercent;
    };
    products.add(nextProductId, newProduct);
    nextProductId += 1;
  };

  func validateCategory(category : Text) {
    let isValid = categories.any(func(c) { Text.equal(c, category) });
    if (not isValid) {
      Runtime.trap("Invalid category: " # category);
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    let filtered = products.values().filter(func(p) { Text.equal(p.category, category) });
    filtered.toArray().sort();
  };

  public query ({ caller }) func getFeaturedProducts() : async [Product] {
    let filtered = products.values().filter(func(p) { p.isFeatured });
    filtered.toArray().sort();
  };

  public query ({ caller }) func getDealProducts() : async [Product] {
    let filtered = products.values().filter(func(p) { p.isDeal });
    filtered.toArray().sort();
  };
};
