import { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"

// 1. Handle browser preflight handshake
export const OPTIONS = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000")
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization")
  return res.status(200).send("OK")
}

// 2. Your main submission endpoint
export const POST = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) => {
  // Authorize your storefront origin immediately
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization")

  try {
    const body = req.body
    console.log("📥 Requisition Received Successfully:", body)

    // Return a clean success response back to Next.js
    return res.status(200).json({
      success: true,
      message: "Requisition data accepted cleanly by Medusa backend."
    })
  } catch (error: any) {
    console.error("❌ Submission processing error:", error)
    return res.status(400).json({
      success: false,
      message: error.message
    })
  }
}
