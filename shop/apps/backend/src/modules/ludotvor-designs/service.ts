import { MedusaService } from "@medusajs/framework/utils"
import DesignPreview from "./models/design-preview"
import DesignRevision from "./models/design-revision"

export default class LudotvorDesignService extends MedusaService({ DesignPreview, DesignRevision }) {}
