import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { routes } from "@/routes";

const container = document.getElementById("app");
if (!container) throw new Error("Failed to find the root element");
const router = createBrowserRouter(routes);

createRoot(container).render(
	<StrictMode>
		<RouterProvider router={router} />
	</StrictMode>,
);
