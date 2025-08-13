import styles from "./App.module.css";
import { Todoform } from "./components/todoform/todoform";
import { Todolist } from "./components/todolist/todolist";
import { Todofilters } from "./components/todofilters/todofilters";
import { useTodos } from "./hooks/todo";
import { Alert } from "./components/alert/alert";
import { Loader } from "./components/loader/loader";

function App() {
  const todos = useTodos();

  return (
    <div className={styles.App}>
      <header className={styles.Header}>
        <img className={styles.Logo} src="/to-do.png" />
        <h2 className={styles.Title}>To-Do App</h2>
      </header>

      <div className={styles.AppContainer}>
        {todos.isloading && <Loader/>}
        {!!todos.error.message && (
          <Alert onclear={todos.error.clear}>{todos.error.message}</Alert>
        )}
        <Todoform oncreate={todos.create} />
        <Todofilters onfilter={todos.filter} />
        <Todolist
          todos={todos.data}
          onupdate={todos.update}
          ondelete={todos.delete}
        />
      </div>
    </div>
  );
}

export default App;
