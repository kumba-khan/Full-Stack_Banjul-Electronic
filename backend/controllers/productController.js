import Product from "../models/Product.js";
import Category from "../models/Category.js";

// The List products
export const listProducts = async (req, res) => {
  const products = await Product.find()
    .populate("category", "name")
    .lean()
    .sort({ createdAt: -1 });
  // products.forEach((p) => {
  //   console.log(p.name, p.category);
  // });
  products.forEach((product) => {
    if (product.stockQuantity <= 2) {
      product.status = "Critical";
    } else if (product.stockQuantity <= 5) {
      product.status = "Low Stock";
    } else {
      product.status = "OK";
    }
  });

  res.render("products/list", { products });
};

//show Create Product form
export const showCreateProduct = async (req, res) => {
  const categories = await Category.find().lean();
  res.render("products/create", { categories });
};

//Create product
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      sku,
      description,
      category,
      price,
      stockQuantity,
      lowStockThreshold,
    } = req.body;

    await Product.create({
      name,
      sku,
      description,
      category,
      price,
      stockQuantity,
      lowStockThreshold,
    });

    req.flash("success", "Product created successfully");
    res.redirect("/products");
  } catch (err) {
    console.error(err);
    req.flash("error", "Error creating product");
    res.redirect("/products/create");
  }
};

// Show edit product form
export const showEditProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("category")
      .lean();
    const categories = await Category.find().lean();

    res.render("products/edit", { product, categories });
  } catch (err) {
    req.flash("error", "Fail to load product");
    res.redirect("/products");
  }
};

// Show product details
export const showProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("category")
      .lean();
    if (!product) {
      req.flash("error", "Product not found");
      return res.redirect("/products");
    }

    res.render("products/show", { product });
  } catch (err) {
    req.flash("error", "Failed to load product");
    res.redirect("/products");
  }
};
// Update product
export const updateProduct = async (req, res) => {
  try {
    const {
      name,
      sku,
      description,
      category,
      price,
      stockQuantity,
      lowStockThreshold,
      status,
    } = req.body;
    await Product.findByIdAndUpdate(req.params.id, {
      name,
      sku,
      description,
      category,
      price,
      stockQuantity,
      lowStockThreshold,
      status,
    });
    req.flash("success", "Product updated successfully");
    res.redirect("/products");
  } catch (err) {
    req.flash("error", "Something went wrong");
    res.redirect("/products");
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    req.flash("success", "Product deleted successfully");
    res.redirect("/products");
  } catch (err) {
    req.flash("error", "Failed to delete product");
    res.redirect("/products");
  }
};
