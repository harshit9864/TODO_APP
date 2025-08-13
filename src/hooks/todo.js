import { useEffect, useState } from "react";
import { api } from "../api";

export function useTodos() {
  const [todos, settodos] = useState([]);
  const [filters, setfilters] = useState({});
  const [errormessage, seterrormessage] = useState();
  const [isloading, setisloading] = useState(false);

  async function fetchtodos() {
    setisloading(true);
    try {
      const data = await api.todos.getall(filters);
      settodos(data);
    } catch (error) {
      seterrormessage("failed");
    } finally {
      setisloading(false);
    }
  }

  useEffect(() => {
    fetchtodos();
  }, [filters]);

  async function handlecreate(newtodo) {
    setisloading(true);
    try {
      await api.todos.create(newtodo);
      await fetchtodos();
    } catch (error) {
      seterrormessage("failed to create");
    } finally {
      setisloading(false);
    }
  }

  async function handleupdate(id, newtodo) {
    setisloading(true);
    try {
      await api.todos.update(id, newtodo);
      await fetchtodos();
    } catch (error) {
      seterrormessage("failed to update");
    } finally {
      setisloading(false);
    }
  }

  async function handledelete(id) {
    setisloading(true);
    try {
      await api.todos.delete(id);
      await fetchtodos();
    } catch (error) {
      seterrormessage("failed to delete");
    } finally {
      setisloading(false);
    }
  }
  return {
    isloading,
    data: todos,
    fetch: fetchtodos,
    filter: setfilters,
    create: handlecreate,
    update: handleupdate,
    delete: handledelete,
    error: {
      message: errormessage,
      clear: () => seterrormessage(),
    },
  };
}
