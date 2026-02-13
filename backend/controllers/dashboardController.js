// Dashboard Controller
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Order from "../models/Order.js";

export const showDashboard = async (req, res) => {
  try {
    // Counts
    const totalProducts = await Product.countDocuments();
    const totalCategories = await Category.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: "pending" });
    const lowStockItems = await Product.countDocuments({
      stockQuantity: { $lte: 5 },
    });

    // Recent orders (latest 5)
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    // Format orders for dashboard
    const formattedOrders = recentOrders.map((order) => {
      const totalAmount =
        order.order_items?.reduce(
          (sum, item) => sum + (item.sub_total || 0),
          0,
        ) || 0;

      return {
        order_number: order.order_number || "N/A",
        status: order.status,
        totalAmount,
        order_date: new Date(order.date).toLocaleDateString("en-GB"),
      };
    });

    res.render("dashboard", {
      totalProducts,
      totalCategories,
      pendingOrders,
      lowStockItems,
      recentOrders: formattedOrders,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).send("Server error");
  }
};
