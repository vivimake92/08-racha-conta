import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import BillForm from ".";

test("Mostra os campos do valor da conta e das pessoas", () => {
  render(<BillForm />);

  expect(screen.getByLabelText("Valor da conta")).toBeInTheDocument();
  expect(screen.getByLabelText("Pessoas")).toBeInTheDocument();
});

test("Divide a conta digitada entre duas pessoas", async () => {
  render(<BillForm />);

  await userEvent.type(screen.getByLabelText("Valor da conta"), "200");

  expect(screen.getByText("R$ 110,00")).toBeInTheDocument();
});

test("Avisa quando não tem ninguém para dividir", async () => {
  render(<BillForm />);

  await userEvent.type(screen.getByLabelText("Valor da conta"), "90");
  await userEvent.clear(screen.getByLabelText("Pessoas"));
  await userEvent.type(screen.getByLabelText("Pessoas"), "0");

  expect(screen.getByRole("alert")).toHaveTextContent(
    "Informe pelo menos 1 pessoa",
  );
});

test("Com tudo certo, nenhum aviso aparece", async () => {
  render(<BillForm />);

  await userEvent.type(screen.getByLabelText("Valor da conta"), "400");

  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
