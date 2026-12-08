import { model } from "@medusajs/framework/utils"

export default model.define("ludotvor_design_preview", {
  id: model.id({ prefix: "ldpreview" }).primaryKey(),
  owner: model.text(),
  mockup: model.text(),
  artwork: model.text(),
  artwork_sha256: model.text(),
})
