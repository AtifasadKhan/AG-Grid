import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import { useMemo } from "react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import { employees } from "../data/employees";

// ✅ Register AG Grid Community modules (required in v32+)
ModuleRegistry.registerModules([AllCommunityModule]);

const Dashboard = () => {
  const columnDefs = useMemo(
    () => [
      { field: "id", headerName: "ID", width: 80 },
      { field: "firstName", filter: true },
      { field: "lastName", filter: true },
      { field: "email", flex: 1 },
      { field: "department", filter: true },
      { field: "position" },
      {
        field: "salary",
        valueFormatter: (p) => `$${p.value.toLocaleString()}`,
        sortable: true,
      },
      { field: "location", filter: true },
      {
        field: "performanceRating",
        sortable: true,
        cellStyle: (p) => ({
          color: p.value >= 4.5 ? "green" : p.value < 4 ? "#d97706" : "inherit",
        }),
      },
      {
        field: "isActive",
        headerName: "Active",
        cellRenderer: (p) => (p.value ? "✅" : "❌"),
      },
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      resizable: true,
      floatingFilter: true,
    }),
    []
  );

  return (
    <div style={{ height: "100vh", width: "100%", padding: 16 }}>
      <h2 style={{ marginBottom: 12 }}>Employee Dashboard</h2>
      <div className="ag-theme-quartz" style={{ height: "90%" }}>
        <AgGridReact
          rowData={employees}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination
          paginationPageSize={10}
          animateRows
        />
      </div>
    </div>
  );
};

export default Dashboard;
