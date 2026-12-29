import React from "react";
import { render, fireEvent } from "@testing-library/react";
import App from "./App";

test("renders the title and the list of games", () => {
  const { getByText } = render(<App />);
  expect(getByText("Piggy Games")).toBeInTheDocument();
  expect(getByText("Piggy Mahjong")).toHaveAttribute(
    "href",
    "https://mahjong.piggygames.net"
  );
  expect(getByText("Plop Circles")).toBeInTheDocument();
  expect(getByText("Apollo's Gasket")).toBeInTheDocument();
});

test("about link leaves the home page", () => {
  const { getByText, queryByText } = render(<App />);
  fireEvent.click(getByText("About me"));
  expect(window.location.pathname).toBe("/about");
  expect(queryByText("Pick a game:")).not.toBeInTheDocument();
});
