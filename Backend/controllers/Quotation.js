import Quotation from "../models/Quotation.js";
import Order from "../models/Order.js";
import { nextNumber, fail, found } from "../utils/helpers.js";

export const list = async (req, res) => {
  res.json(
    await Quotation.find()
      .populate("orderId", "orderNumber contact")
      .sort("-createdAt"),
  );
};

export async function create(req, res) {
  const {
    orderId,
    unitPrice = {},
    taxes = 0,
    freight = 0,
    validUntil,
    terms,
  } = req.body || {};

  // Find the selected order
  const order = found(await Order.findById(String(orderId)));

  // Prepare quotation items
  const items = order.products.map((p) => {
    const price = Number(unitPrice[String(p.productId)]);

    if (
      unitPrice[String(p.productId)] === undefined ||
      unitPrice[String(p.productId)] === "" ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      throw fail(400, `Invalid price for ${p.productCode}`);
    }

    return {
      productId: p.productId,
      quantity: p.quantity,
      unitPrice: price,
    };
  });

  // Generate quotation number FIRST
  const quotationNumber = await nextNumber("QUO");

  // Create quotation
  const quote = new Quotation({
    quotationNumber,
    orderId: order._id,
    items,
    taxes: Number(taxes),
    freight: Number(freight),
    validUntil,
    terms,
    createdBy: req.user._id,
  });

  // Calculate subtotal and total
  quote.subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0,
  );

  quote.total = quote.subtotal + Number(taxes) + Number(freight);

  // Save quotation
  await quote.save();

  res.status(201).json({
    message: "Quotation saved successfully",
    quotation: quote,
  });
}

export async function updateStatus(req, res) {
  const quote = found(await Quotation.findById(req.params.id));

  const allowedStatuses = ["Draft", "Sent", "Accepted", "Rejected"];

  const newStatus = req.body?.status;

  if (!allowedStatuses.includes(newStatus)) {
    throw fail(400, "Invalid quotation status");
  }

  quote.status = newStatus;

  await quote.save();

  // Update related order when quotation is sent
  if (quote.status === "Sent") {
    await Order.updateOne(
      {
        _id: quote.orderId,
        status: "Under Review",
      },
      {
        $set: {
          status: "Quotation Sent",
        },
        $push: {
          history: {
            status: "Quotation Sent",
            by: req.user._id,
          },
        },
      },
    );
  }

  res.json({
    message: "Quotation status updated successfully",
    quotation: quote,
  });
}
