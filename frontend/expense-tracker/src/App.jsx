import { useState, useEffect } from "react";
import axios from "axios";
import useLocalStorage from "./hooks/useLocalStorage";
import StatsCards from "./components/Dashboard/StatsCards";
import FilterBar from "./components/Dashboard/FilterBar";
import ExpenseTable from "./components/Dashboard/ExpenseTable";

import DonutChart from "./components/Charts/DonutChart";
import BarChart from "./components/Charts/BarChart";

import Modal from "./components/Modals/Modal";
import ExpenseForm from "./components/Modals/ExpenseForm";
import BudgetForm from "./components/Modals/BudgetForm";
import ConfirmDialog from "./components/Modals/ConfirmDialog";

import "./index.css";
function App() {
  const [budget, setBudget] = useLocalStorage("expense-tracker-budget", 20000);

  const [expenses, setExpenses] = useLocalStorage("expense-tracker-expenses", [
    // {
    //   id: "1",
    //   name: "Expense on pizza",
    //   amount: 499,
    //   category: "food",
    //   date: "2024-01-15",
    // },
    // {
    //   id: "2",
    //   name: "Grocery shopping",
    //   amount: 1200,
    //   category: "groceries",
    //   date: "2024-02-10",
    // },
    // {
    //   id: "3",
    //   name: "Metro card recharge",
    //   amount: 500,
    //   category: "travel",
    //   date: "2024-03-05",
    // },
    // {
    //   id: "4",
    //   name: "Medicine",
    //   amount: 350,
    //   category: "health",
    //   date: "2024-04-20",
    // },
    // {
    //   id: "5",
    //   name: "Restaurant dinner",
    //   amount: 899,
    //   category: "food",
    //   date: "2024-05-12",
    // },
  ]);
  const [userName] = useLocalStorage("expense-tracker-user", "Ankit Choudhary");

  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const [modals, setModals] = useState({
    addExpense: false,
    editExpense: false,
    addBudget: false,
    deleteConfirm: false,
  });

  const [selectedExpense, setSelectedExpense] = useState(null);

  const totalExpense = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const remainingBudget = budget - totalExpense;

  const filteredExpenses = expenses.filter((expense) => {
    const matchesCategory =
      activeCategory === "all" || expense.category === activeCategory;

    const matchesSearch = expense.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    const url = "http://localhost:3000/getAllExpense";
    axios
      .get(url)
      .then((res) => {
        console.log("allExpense====>", res.data);
        const formattedData = res.data.map((item) => ({
          ...item,
          amount: Number(item.amount),
        }));
        setExpenses(formattedData);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const openModal = (modalName) => {
    setModals((prev) => ({ ...prev, [modalName]: true }));
  };

  const closeModal = (modalName) => {
    setModals((prev) => ({ ...prev, [modalName]: false }));

    if (modalName === "editExpense" || modalName === "deleteConfirm") {
      setSelectedExpense(null);
    }
  };

  const handleEditClick = (expense) => {
    setSelectedExpense(expense);
    openModal("editExpense");
  };

  const handleDeleteClick = (expense) => {
    setSelectedExpense(expense);
    openModal("deleteConfirm");
  };

  const addExpense = async (newExpense) => {
    try {
      const expenseWithId = {
        ...newExpense,
        id: Number(`${Date.now()}${Math.floor(Math.random() * 1000)}`),
        // id: crypto.randomUUID(),
      };
      // setExpenses((prev) => [
      //   ...prev,
      //   { ...newExpense, id: crypto.randomUUID() },
      // ]);
      console.log("add expense===>>>", newExpense);
      const res = await axios.post(
        "http://localhost:3000/addExpense",
        expenseWithId,
      );

      console.log("API Response :", res.data);

      setExpenses((prev) => [...prev, expenseWithId]);

      closeModal("addExpense");
    } catch (error) {
      console.log("Error Adding Expense", error);
    }
  };

  const updateExpense = async (updatedExpense) => {
    // setExpenses((prev) =>
    //   prev.map((exp) => (exp.id === updatedExpense.id ? updatedExpense : exp)),
    // );
    // closeModal("editExpense");

    try {
      const res = await axios.put(
        `http://localhost:3000/expense/${updatedExpense.id}`,
        updatedExpense,
      );

      console.log("Update API Response:", res.data);

      setExpenses((prev) =>
        prev.map((exp) =>
          exp.id === updatedExpense.id ? updatedExpense : exp,
        ),
      );

      closeModal("editExpense");
    } catch (error) {
      console.log("Error updating expense:", error);
    }
  };

  const deleteExpense = async () => {
    if (!selectedExpense) return;

    try {
      const res = await axios.delete(
        `http://localhost:3000/expense/${selectedExpense.id}`,
      );

      console.log("Delete API Response:", res.data);

      setExpenses((prev) =>
        prev.filter((exp) => exp.id !== selectedExpense.id),
      );

      closeModal("deleteConfirm");
    } catch (error) {
      console.log("Error deleting expense:", error);
    }
    // if (selectedExpense) {
    //   setExpenses((prev) =>
    //     prev.filter((exp) => exp.id !== selectedExpense.id),
    //   );
    //   closeModal("deleteConfirm");
    // }
  };

  const addBudget = (amount) => {
    setBudget((prev) => prev + parseFloat(amount));
    closeModal("addBudget");
  };

  return (
    <div className="app">
      <header className="header">
        <h1 className="header-title">Expense Tracker</h1>
      </header>
      <main className="main-content">
        <h2 className="greeting">Hello, {userName}</h2>
        <StatsCards
          budget={budget}
          totalExpense={totalExpense}
          remaining={remainingBudget}
        />
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddBudget={() => openModal("addBudget")}
          onAddExpense={() => openModal("addExpense")}
        />

        <div className="charts-section">
          <DonutChart expenses={expenses} />

          <BarChart expenses={expenses} />
        </div>
        <ExpenseTable
          expenses={filteredExpenses}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
        />
      </main>
      <Modal
        isOpen={modals.addExpense}
        onClose={() => closeModal("addExpense")}
        title="Add Expense"
      >
        <ExpenseForm onSubmit={addExpense} />
      </Modal>
      <Modal
        isOpen={modals.editExpense}
        onClose={() => closeModal("editExpense")}
        title="Edit Expense"
      >
        <ExpenseForm initialData={selectedExpense} onSubmit={updateExpense} />
      </Modal>
      <Modal
        isOpen={modals.addBudget}
        onClose={() => closeModal("addBudget")}
        title="Add Budget"
      >
        <BudgetForm onSubmit={addBudget} />
      </Modal>
      <ConfirmDialog
        isOpen={modals.deleteConfirm}
        onClose={() => closeModal("deleteConfirm")}
        onConfirm={deleteExpense}
        title="Are you sure"
        message="You won't be able to revert this!"
      />
    </div>
  );
}
export default App;
