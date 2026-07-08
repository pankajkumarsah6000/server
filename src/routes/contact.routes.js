import { Router } from "express";
import {
  createContact,
  getAllContacts,
  deleteContact,
} from "../controllers/contact.controller.js";
import validate from "../middlewares/validate.middleware.js";
import contactLimiter from "../middlewares/rateLimit.middleware.js";
import contactSchema from "../schemas/contact.schema.js";

const router = Router();

// Create Contact
router.post("/", contactLimiter, validate(contactSchema), createContact);

// Get All Contacts
router.get("/", getAllContacts);

// Delete Contact
router.delete("/:id", deleteContact);

export default router;