import type { RouteObject } from "react-router";

import Layout from "./components/Layout";
import Count from "./pages/Count";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

export const routes: RouteObject[] = [
	{
		element: <Layout />,
		children: [
			{ index: true, element: <Home /> },
			{ path: "count", element: <Count /> },
			{ path: "*", element: <NotFound /> },
		],
	},
];
