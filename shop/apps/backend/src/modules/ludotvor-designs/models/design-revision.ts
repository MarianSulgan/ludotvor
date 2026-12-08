import { model } from "@medusajs/framework/utils"

export default model.define("ludotvor_design_revision", {
  id: model.id({ prefix: "ldrev" }).primaryKey(),
  preview_id: model.text(),
  cart_id: model.text(),
  variant_id: model.text(),
})
