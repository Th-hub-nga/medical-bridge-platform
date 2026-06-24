import { MedusaContainer } from "@medusajs/framework/types";

export default async function ({ container }: { container: MedusaContainer }) {
  const regionModule = container.resolve("region");
  const fulfillmentModule = container.resolve("fulfillment");

  const regions = await regionModule.listRegions();
  const region = regions[0];

  await fulfillmentModule.createShippingOptions([{
    name: "Standard Delivery",
    price_type: "flat",
    provider_id: "manual",
    service_zone_id: region.countries[0].id,
    shipping_profile_id: "sp_01",
    data: {},
    type: {
      label: "Standard Shipping",
      description: "Standard shipping choice",
      code: "standard"
    }
  }]);

  console.log("Shipping Option created successfully!");
}
