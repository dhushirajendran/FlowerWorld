const Delivery = require("../models/Delivery");

// ✅ Create a new delivery
exports.createDelivery = async (req, res) => {
  try {
    const { orderId, recipientName, address, phone, deliveryDate } = req.body;

    const newDelivery = new Delivery({
      orderId,
      recipientName,
      address,
      phone,
      deliveryDate,
    });

    await newDelivery.save();
    res.status(201).json({ message: "Delivery created successfully", delivery: newDelivery });
  } catch (error) {
    res.status(500).json({ message: "Error creating delivery", error: error.message });
  }
};

// ✅ Get all deliveries (Admin)
exports.getAllDeliveries = async (req, res) => {
  try {
    const deliveries = await Delivery.find().populate("orderId");
    res.status(200).json(deliveries);
  } catch (error) {
    res.status(500).json({ message: "Error fetching deliveries", error: error.message });
  }
};

// ✅ Get delivery by ID
exports.getDeliveryById = async (req, res) => {
  try {
    const delivery = await Delivery.findById(req.params.id).populate("orderId");
    if (!delivery) return res.status(404).json({ message: "Delivery not found" });
    res.status(200).json(delivery);
  } catch (error) {
    res.status(500).json({ message: "Error fetching delivery", error: error.message });
  }
};

// ✅ Update delivery
exports.updateDelivery = async (req, res) => {
  try {
    const { recipientName, address, phone, deliveryDate, status } = req.body;

    const updatedDelivery = await Delivery.findByIdAndUpdate(
      req.params.id,
      { recipientName, address, phone, deliveryDate, status },
      { new: true, runValidators: true }
    );

    if (!updatedDelivery) return res.status(404).json({ message: "Delivery not found" });

    res.status(200).json({ message: "Delivery updated successfully", delivery: updatedDelivery });
  } catch (error) {
    res.status(500).json({ message: "Error updating delivery", error: error.message });
  }
};

// ✅ Delete delivery
exports.deleteDelivery = async (req, res) => {
  try {
    const deletedDelivery = await Delivery.findByIdAndDelete(req.params.id);
    if (!deletedDelivery) return res.status(404).json({ message: "Delivery not found" });

    res.status(200).json({ message: "Delivery deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting delivery", error: error.message });
  }
};
