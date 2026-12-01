import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { expect, it } from "vitest";

import { routes } from "@/routes";

const createTestRouter = (initialRoute = "/") =>
	createMemoryRouter(routes, { initialEntries: [initialRoute] });

it("renders NotFound page for an invalid route", () => {
	const router = createTestRouter("/invalid-route");
	render(<RouterProvider router={router} />);
	expect(screen.getByText("Not Found")).toBeInTheDocument();
});

it("can browse to the count page and increment counter", async () => {
	const user = userEvent.setup();
	const router = createTestRouter();
	render(<RouterProvider router={router} />);
	expect(screen.getByText("Welcome!")).toBeInTheDocument();
	await user.click(screen.getByText("Go to count page"));
	expect(await screen.findByText("Count Page")).toBeInTheDocument();
	await user.click(screen.getByText("Increment"));
	expect(await screen.findByText("Current Count: 1")).toBeInTheDocument();
});
