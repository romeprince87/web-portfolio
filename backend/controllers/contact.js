const Contact = require("../models/contactModel");

exports.contactUs = async (req, res, next) => {
  const { firstName, lastName, subject, message } = req.body;

  const contact = await Contact.create({
    firstName,
    lastName,
    subject,
    message,
  });

  res.status(200).json({
    succes: true,
    contact,
  });
};
