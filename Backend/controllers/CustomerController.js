
import Customer from "../models/Cistomer.js";
import Order from "../models/Order.js";
import { found } from "../utils/helpers.js";

export const list = async (req, res) => {
    const customers = await Customer.find().sort({ createdAt: -1 });

    res.json(customers);
};

export async function getOne(req, res) {
    const customer = found(
        await Customer.findById(req.params.id)
    );

    const orders = await Order.find({
        customerId: customer._id
    }).sort({ createdAt: -1 });

    res.json({
        customer,
        orders
    });
}
