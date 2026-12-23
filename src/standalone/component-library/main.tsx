import React from "react"
import { createRoot } from "react-dom/client"
import "../../index.css"
import "../../styles/studio-control-system.css"
import "../../styles/studio-control-vars.generated.css"
import "../../styles/studio-control-core.css"
import "../../styles/studio-control-split.css"
import "../../styles/studio-control-fields.css"
import "../../styles/studio-control-motion.css"
import "../../styles/studio-text-input.css"
import "../../styles/studio-dropdown-geometry.css"
import "../../styles/studio-upload-geometry.css"
import "../../components/studio-hub/studio-hub-confirmed-full-width.css"
import StudioHubConfirmedPrimitiveCatalog from "../../components/studio-hub/StudioHubConfirmedPrimitiveCatalog"

const root = document.getElementById("root")
if (!root) throw new Error("Standalone component-library root element is missing")

createRoot(root).render(
  <React.StrictMode>
    <main className="vt-standalone-component-library">
      <StudioHubConfirmedPrimitiveCatalog />
    </main>
  </React.StrictMode>,
)
