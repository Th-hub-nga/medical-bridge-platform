import { createWorkflow, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { createOrderWorkflow } from "@medusajs/medusa/core-flows"

export const createRequisitionWorkflow = createWorkflow("create-requisition", function (input) {
  const order = createOrderWorkflow.run({
    input: {
      cart_id: input.cart_id,
      metadata: {
        hospital_name: input.hospital_name,
        po_number: input.po_number,
        requisition_type: "institutional"
      }
    }
  });
  return new WorkflowResponse(order);
});