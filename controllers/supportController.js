const Ticket = require("../models/Ticket");

exports.submitTicket = async (req, res) => {
    const ticket = await Ticket.create({
        user: req.user._id,
        message: req.body.message,
    });
    res.status(201).json(ticket);
};

exports.getFAQs = (req, res) => {
    res.json([
        { q: "How do I reset my password?", a: "Go to profile > change password." },
        { q: "How to upgrade plan?", a: "Visit billing section in dashboard." }
    ]);
};
