import Category from "../models/Category.js";

//Create category
export const createCategory = async (req, res) => {
  try {
    const { name, description, status } = req.body;

    await Category.create({
      name,
      description, // now saved
      status, // now saved
      productsCount: 0, // optional: default count
    });

    req.flash("success", "Category created successfully");
    res.redirect("/categories");
  } catch (err) {
    req.flash("error", "Category name already exists or an error occurred");
    res.redirect("/categories/create");
  }
};

// The List categories
export const listCategories = async (req, res) => {
  const categories = await Category.find().sort({ createdAt: -1 }).lean();
  res.render("categories/list", { categories });
};

// Show create category form
export const showCreateCategory = (req, res) => {
  res.render("categories/create");
};

// Show edit category form
export const showEditCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id).lean();
    if (!category) {
      req.flash("error", "Category not found");
      return res.redirect("/categories");
    }
    res.render("categories/edit", { category });
  } catch (err) {
    req.flash("error", "Something went wrong");
    res.redirect("/categories");
  }
};

// Update category
export const updateCategory = async (req, res) => {
  try {
    const { name, description, status } = req.body;
    await Category.findByIdAndUpdate(req.params.id, {
      name,
      description,
      status,
    });
    req.flash("success", "Category updated successfully");
    res.redirect("/categories");
  } catch (err) {
    req.flash("error", "Failed to update category");
    return res.redirect("/categories");
  }
};

//Delete category
export const deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    req.flash("success", "Category deleted successfully");
    res.redirect("/categories");
  } catch (err) {
    req.flash("error", "Failed to delete category");
    res.redirect("/categories");
  }
};
