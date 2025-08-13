import { useEffect, useState } from "react";
import { PRIORITY_FILTERS, COMPLETED_FILTERS } from "../../constants/filters";
import styles from "./todofilters.module.css";

export function Todofilters({ onfilter }) {
  const [completed, setcompleted] = useState("all");
  const [priority, setpriority] = useState("all");

  useEffect(() => {
    const filters = {
      completed: COMPLETED_FILTERS[completed].value,
      priority: PRIORITY_FILTERS[priority].value,
    };

    onfilter(filters);
  }, [completed, priority]);
  return (
    <section>
      <h3>Filters</h3>

      <div className={styles.Filters}>
        <label htmlFor="completed">Completed</label>
        <select
          id="completed"
          defaultValue={completed}
          onChange={(event) => setcompleted(event.target.value)}
        >
          {Object.entries(COMPLETED_FILTERS).map(([key, { label }]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          defaultValue={priority}
          onChange={(event) => setpriority(event.target.value)}
        >
          {Object.entries(PRIORITY_FILTERS).map(([key, { label }]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}
