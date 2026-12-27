import Order from "../models/Order.js";
import Customer from "../models/Cistomer.js";
import Product from "../models/Product.js";
import { nextNumber, fail, found } from "../utils/helpers.js";

const BOX = { "250ml": 48, "500ml": 24, "1L": 12 };

const NEXT = {
  New: ["Under Review", "Cancelled"],
  "Under Review": ["Quotation Sent", "Cancelled"],
  "Quotation Sent": ["Confirmed", "Cancelled"],
  Confirmed: ["Processing", "Cancelled"],
  Processing: ["Dispatched", "Cancelled"],
  Dispatched: ["Delivered"],
  Delivered: [],
  Cancelled: [],
};

export async function create(req, res) {
  console.log("Order request body:", req.body);
  const b = req.body || {};
  if (b.consent !== true) throw fail(400, "Consent is required");
  if (
    !Array.isArray(b.products) ||
    !b.products.length ||
    b.products.length > 20
  )
    throw fail(400, "Select at least one product");

  const products = [];
  for (const item of b.products) {
    const p = await Product.findOne({
      _id: String(item?.productId),
      isActive: true,
    });
    const quantity = Number(item?.quantity);
    if (!p || !Number.isInteger(quantity) || quantity < 1)
      throw fail(400, "Invalid product or quantity");
        const unit = item.unit === "box" ? "box" : "bottle";
    const boxRate = p.boxPrice ?? (p.price == null ? null : p.price * BOX[p.size]);
    products.push({
      productId: p._id,
      productCode: p.productCode,
      quantity,
      unit,
      bottlesPerBox: BOX[p.size],
      unitPrice: unit === "box" ? boxRate : p.price,
    });
  }

  const contact = {
    customerName: b.customerName,
    contactPerson: b.contact,
    phone: String(b.phone || ""),
    email: b.email,
  };
  const customer =
  (await Customer.findOne({ phone: contact.phone })) ||
  (await Customer.create({
    ...contact,
    address: b.deliveryAddress
  }));

  const order = new Order({
    customerId: customer._id,
    contact,
    products,
    deliveryCity: b.deliveryCity,
    deliveryAddress: b.deliveryAddress,
    buyerMessage: b.buyerMessage,
    history: [{ status: "New" }],
  });
  await order.validate();
  order.orderNumber = await nextNumber("ARO");
  await order.save();
  res.status(201).json({ orderNumber: order.orderNumber });
}

export async function list(req, res) {
  const { status, search, from, to } = req.query;
  const q = {};
  if (status) q.status = String(status);
  if (from || to)
    q.createdAt = {
      ...(from && { $gte: new Date(from) }),
      ...(to && { $lte: new Date(`${to}T23:59:59.999Z`) }),
    };
  if (search) {
    const rx = new RegExp(
      String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i",
    );
    q.$or = [
      { orderNumber: rx },
      { "contact.customerName": rx },
      { "contact.phone": rx },
    ];
  }
  res.json(await Order.find(q).sort("-createdAt").limit(200));
}
export const getOne = async (req, res) => {
  res.json(
    found(
      await Order.findById(req.params.id)
        .populate("products.productId")
        .populate("history.by", "name"),
    ),
  );
};
export async function updateStatus(req, res) {
  const order = found(await Order.findById(req.params.id));
  const status = req.body?.status;
  if (!NEXT[order.status].includes(status))
    throw fail(400, `Cannot move from ${order.status} to ${status}`);
  order.status = status;
  order.history.push({ status, by: req.user._id });
  await order.save();
  res.json(order);
}
export async function stats(req, res) {
  const [newRequests, pendingQuotations, confirmed, recent] = await Promise.all(
    [
      Order.countDocuments({ status: "New" }),
      Order.countDocuments({ status: "Under Review" }),
      Order.countDocuments({ status: "Confirmed" }),
      Order.find().sort("-updatedAt").limit(5),
    ],
  );
  res.json({ newRequests, pendingQuotations, confirmed, recent });
}
