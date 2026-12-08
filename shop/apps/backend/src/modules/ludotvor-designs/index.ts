import { Module } from "@medusajs/framework/utils"
import LudotvorDesignService from "./service"

export const LUDOTVOR_DESIGNS = "ludotvorDesigns"
export default Module(LUDOTVOR_DESIGNS, { service: LudotvorDesignService })
