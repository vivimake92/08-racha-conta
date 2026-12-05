import { useState } from "react";

import { formatCurrency, getBillError, getSummary } from "../../utils/bill";

import styles from "./bill-form.module.css";

export default function BillForm() {
  const [total, setTotal] = useState("");
  const [people, setPeople] = useState(2);
  const [percent, setPercent] = useState(10);

  const error = getBillError(total, people);
  const summary = getSummary(Number(total), Number(people), Number(percent));

  return (
    <section className={styles.card}>
      <div className={styles.cardInput}>
        <label htmlFor="total" className={styles.label}>
          Valor da conta
        </label>
        <input
          id="total"
          type="number"
          className={styles.input}
          value={total}
          onChange={(e) => setTotal(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="people" className={styles.cardInput}>
          Pessoas
        </label>
        <input
          id="people"
          type="number"
          className={styles.input}
          value={people}
          onChange={(e) => setPeople(e.target.value)}
        />
      </div>

      <p className={styles.label}>Gorjeta</p>
      <div className={styles.tips}>
        <button
          className={percent == 0 ? styles.active : styles.tip}
          onClick={() => setPercent(0)}
        >
          0%
        </button>

        <button
          className={percent == 10 ? styles.active : styles.tip}
          onClick={() => setPercent(10)}
        >
          10%
        </button>

        <button
          className={percent == 15 ? styles.active : styles.tip}
          onClick={() => setPercent(15)}
        >
          15%
        </button>
      </div>

      {error != "" ? (
        <p className={styles.alert} role="alert">
          {error}
        </p>
      ) : (
        <div className={styles.result}>
          <p>
            Total com gorjeta <strong>{formatCurrency(summary.total)}</strong>
          </p>
          <p>
            Cada pessoa paga <strong>{formatCurrency(summary.share)}</strong>
          </p>
        </div>
      )}
    </section>
  );
}
