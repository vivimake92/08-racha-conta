import { addTip, formatCurrency, splitBill } from "./bill";

describe("Função addTip", () => {
  test("soma 10% de gorjeta em uma conta de 100 reais", () => {
    expect(addTip(100, 10)).toBe(110);
  });

  test("soma 15% de gorjeta em uma conta de 100 reais", () => {
    expect(addTip(80, 15)).toBe(92);
  });
});

describe("Valor em R$", () => {
  test("Transforma os valores em Reais (R$)", () => {
    expect(formatCurrency(10)).toBe("R$ 10,00");
  });
});

describe("Valor em R$", () => {
  test("Transforma os valores em Reais (R$)", () => {
    expect(formatCurrency(9.5)).toBe("R$ 9,50");
  });
});

describe("Valor em R$", () => {
  test("Transforma os valores em Reais (R$)", () => {
    expect(formatCurrency(1234.5)).toBe("R$ 1234,50");
  });
});

test("Divide 100 para 3 pessoas", () => {
  expect(splitBill(100, 3)).toBeCloseTo(33.33);
});
