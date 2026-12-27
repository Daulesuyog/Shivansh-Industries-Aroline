// import Bill from "../models/Bill.js";
// import Order from "../models/Order.js";
// import Quotation from "../models/Quotation.js";
// import { nextNumber, fail, found } from "../utils/helpers.js";

// export async function createOrGet (req, res) {
//   const order = found(
//     await Order.findById(req.params.id).populate("products.productId"),
//   );
//   const old = await Bill.findOne({ orderId: order._id });
//   if (old) return res.json(old);
//   if (
//     !["Confirmed", "Processing", "Dispatched", "Delivered"].includes(
//       order.status,
//     )
//   )
//     throw fail(400, "Confirm the order first");
//   const quote = await Quotation.findOne({
//     orderId: order._id,
//     status: "Accepted",
//   }).sort("-createdAt");
//   if (!quote) throw fail(400, "Mark a quotation as Accepted first");

//   const items = order.products.map((p) => {
//     const q = quote.items.find((i) => i.productId.equals(p.productId._id));
//     return {
//       name: p.productId.productName,
//       unit: p.unit,
//       bottlesPerBox: p.bottlesPerBox,
//       quantity: p.quantity,
//       rate: q.unitPrice,
//       amount: p.quantity * q.unitPrice,
//     };
//   });
//   const { subtotal, taxes, freight, total } = quote;
//   res.json(
//     await Bill.create({
//       billNumber: await nextNumber("BILL"),
//       orderId: order._id,
//       orderNumber: order.orderNumber,
//       contact: order.contact,
//       address: `${order.deliveryAddress}, ${order.deliveryCity}`,
//       items,
//       subtotal,
//       taxes,
//       freight,
//       total,
//     }),
//   );
// }

import Bill from "../models/Bill.js";
import Order from "../models/Order.js";
import Quotation from "../models/Quotation.js";
import { nextNumber, fail, found } from "../utils/helpers.js";

export async function createOrGet(req, res) {
  const order = found(
    await Order.findById(req.params.id)
      .populate("products.productId")
      .populate("customerId"),
  );

  // take the name from the order, or else from the customer record
  const customerName =
    order.contact?.customerName ||
    order.customerId?.customerName ||
    order.customerId?.companyName;

  const old = await Bill.findOne({ orderId: order._id });
  if (old) {
    if (!old.contact?.customerName && customerName) {
      old.contact.customerName = customerName;
      await old.save();
    }
    return res.json(old);
  }

  if (!["Confirmed", "Processing", "Dispatched", "Delivered"].includes(order.status))
    throw fail(400, "Confirm the order first");

  const quote = await Quotation.findOne({
    orderId: order._id,
    status: "Accepted",
  }).sort("-createdAt");
  if (!quote) throw fail(400, "Mark a quotation as Accepted first");

  const items = order.products.map((p) => {
    const q = quote.items.find((i) => i.productId.equals(p.productId._id));
    if (!q) throw fail(400, "Quotation does not match this order");
    return {
      name: p.productId.productName,
      unit: p.unit,
      bottlesPerBox: p.bottlesPerBox,
      quantity: p.quantity,
      rate: q.unitPrice,
      amount: p.quantity * q.unitPrice,
    };
  });

  const { subtotal, taxes, freight, total } = quote;
  res.json(
    await Bill.create({
      billNumber: await nextNumber("BILL"),
      orderId: order._id,
      orderNumber: order.orderNumber,
      contact: { customerName, phone: order.contact?.phone },
      address: `${order.deliveryAddress}, ${order.deliveryCity}`,
      items,
      subtotal,
      taxes,
      freight,
      total,
    }),
  );
}
