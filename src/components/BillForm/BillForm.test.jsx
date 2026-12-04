import { render, screen } from "@testing-library/react";

import BillForm from ".";

test("Mostra os campos do valor da conta e das pessoas", () => {
  render(<BillForm />);

  expect(screen.getByLabelText("Valor da conta")).toBeInTheDocument();
  expect(screen.getByLabelText("Pessoas")).toBeInTheDocument();
});
