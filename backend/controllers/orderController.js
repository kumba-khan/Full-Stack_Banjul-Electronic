import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const listOrders = async (req, res) => {
  const orders = await Order.find()
    .populate("order_items.product_id", "name price")
    .lean()
    .sort({ createdAt: -1 });

  const formattedOrders = orders.map((order) => {
    const item_count = order.order_items.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );
    const order_date = order.date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });

    const total_amount = order.order_items.reduce(
      (sum, item) => sum + item.sub_total,
      0,
    );

    return {
      ...order,
      item_count,
      total_amount,
      order_date,
    };
  });

  res.render("orders/list", { orders: formattedOrders });
};

export const showCreateOrder = async (req, res) => {
  const products = await Product.find().lean();
  res.render("orders/create", { products });
};

export const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      customerPhone,
      customerEmail,
      product,
      quantity,
      notes,
    } = req.body;

    if (!customerName || !customerPhone || !product) {
      req.flash("error", "Please fill in all required fields.");
      return res.redirect("/orders/create");
    }

    const orderItems = [];

    // Normalize single vs multiple items
    const products = Array.isArray(product) ? product : [product];
    const quantities = Array.isArray(quantity) ? quantity : [quantity];

    for (let i = 0; i < products.length; i++) {
      const dbProduct = await Product.findById(products[i]).lean();

      if (!dbProduct) continue;

      const qty = Number(quantities[i]) || 1;
      const unitPrice = dbProduct.price;
      const subTotal = qty * unitPrice;

      orderItems.push({
        product_id: dbProduct._id,
        quantity: qty,
        unit_price: unitPrice,
        sub_total: subTotal,
      });
    }

    if (orderItems.length === 0) {
      req.flash("error", "Please add at least one product to the order.");
      return res.redirect("/orders/create");
    }

    await Order.create({
      order_number: `ORD-${Date.now()}`,
      customer_name: customerName,
      customer_phone: customerPhone,
      customer_email: customerEmail,
      order_items: orderItems,
      order_notes: notes,
    });

    req.flash("success", "Order created successfully.");
    res.redirect("/orders");
  } catch (error) {
    console.error("Create Order Error:", error);
    req.flash("error", "An error occurred while creating the order.");
    res.redirect("/orders/create");
  }
};

// SHOW SINGLE ORDER
export const showOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("order_items.product_id", "name price")
      .lean();

    if (!order) {
      req.flash("error", "Order not found");
      return res.redirect("/orders");
    }

    const order_date = (order.createdAt || order.date).toLocaleDateString(
      "en-US",
      {
        year: "numeric",
        month: "short",
        day: "2-digit",
      },
    );

    // calculate total amount
    const total_amount = order.order_items.reduce(
      (sum, item) => sum + item.sub_total,
      0,
    );

    res.render("orders/show", {
      order,
      total_amount,
      order_date,
    });
  } catch (err) {
    console.error("Show Order Error:", err);
    req.flash("error", "Unable to load order");
    res.redirect("/orders");
  }
};
// Show edit form
export const showEditOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("order_items.product_id", "name price")
      .lean();

    if (!order) {
      req.flash("error", "Order not found");
      return res.redirect("/orders");
    }

    const totalAmount = order.order_items.reduce(
      (sum, item) => sum + item.sub_total,
      0,
    );

    res.render("orders/edit", { order, totalAmount });
  } catch (err) {
    console.error(err);
    req.flash("error", "Unable to load order for editing");
    res.redirect("/orders");
  }
};

// Handle full order update (customer info, notes, etc.)
export const updateOrder = async (req, res) => {
  try {
    //console.log("UPDATE HIT:", req.params.id, req.body);

    const { customerName, customerPhone, customerEmail, notes, status } =
      req.body;

    await Order.findByIdAndUpdate(req.params.id, {
      customer_name: customerName,
      customer_phone: customerPhone,
      customer_email: customerEmail,
      order_notes: notes,
      status,
    });

    req.flash("success", "Order updated successfully");
    res.redirect(`/orders/${req.params.id}`);
  } catch (err) {
    console.error(err);
    req.flash("error", "Failed to update order");
    res.redirect("/orders");
  }
};

/* DELETE ORDER */
export const deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    req.flash("success", "Order deleted successfully");
    res.redirect("/orders");
  } catch (err) {
    req.flash("error", "Failed to delete order");
    res.redirect("/orders");
  }
};
