import { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { createRequisitionWorkflow } from "../../../workflows/create-requisition"

export const AUTHENTICATE = false;

export const OPTIONS = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, x-publishable-api-key");
  return res.status(200).send("OK");
};

export const POST = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, x-publishable-api-key");
  try {
    const { cart_id, email, hospital_name, address_1, po_number } = req.body;
    console.log("🎬 Bypassing Key Check - Starting Workflow for Cart:", cart_id);
    const { result } = await createRequisitionWorkflow(req.scope).run({
      input: { cart_id, email, hospital_name, address_1, po_number }
    });
    console.log("✅ Order successfully saved to DB");
    return res.status(200).json({ success: true, message: "Requisition registered.", order: result });
  } catch (error) {
    console.error("❌ Workflow Error:", error);
    return res.status(400).json({ success: false, message: error.message });
  }
};