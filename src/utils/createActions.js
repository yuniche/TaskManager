  export const createActions = (setItem) => {
    const addItem = (item) => {
      setItem((prev) => [item, ...prev]);
    };
    const deleteItem = (idItem) => {
      setItem((prev) => prev.filter((item) => item.id !== idItem));
    };
    const updateItem = (idItem, updates) => {
      setItem((prev) =>
        prev.map((item) =>
          item.id === idItem ? { ...item, ...updates } : item,
        ),
      );
    };
    return { addItem, deleteItem, updateItem };
  };