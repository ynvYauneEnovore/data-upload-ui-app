import React, { useState } from "react";

interface IPayment {
  id: string;
  amount: number;
  method: string;
  date: string;
  status: string;
}

const examplePayments: IPayment[] = [
  {
    id: "1",
    amount: 100,
    method: "Tarjeta",
    date: "2025-05-01",
    status: "Completado",
  },
  {
    id: "2",
    amount: 50,
    method: "Efectivo",
    date: "2025-05-02",
    status: "Pendiente",
  },
  {
    id: "3",
    amount: 75,
    method: "Transferencia",
    date: "2025-05-03",
    status: "Completado",
  },
  {
    id: "4",
    amount: 120,
    method: "Tarjeta",
    date: "2025-05-04",
    status: "Fallido",
  },
  {
    id: "5",
    amount: 200,
    method: "Efectivo",
    date: "2025-05-05",
    status: "Completado",
  },
  {
    id: "6",
    amount: 300,
    method: "Transferencia",
    date: "2025-05-06",
    status: "Pendiente",
  },
];

export default function PaymentsList() {
  const [payments, setPayments] = useState<IPayment[]>(examplePayments);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const filteredPayments = payments.filter(
    (p) =>
      p.method.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.date.includes(searchTerm)
  );

  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => setCurrentPage(page);

  const handleItemsPerPageChange = (value: number) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  return (
    <main className="grow content pt-5" role="main">
      <div className="container-fixed">
        <h1 className="text-xl font-medium mb-4">Panel de Pagos</h1>

        <div className="flex justify-between items-center mb-4">
          <input
            type="text"
            placeholder="Buscar pagos"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input input-sm"
          />
          <select
            className="select select-sm"
            value={itemsPerPage}
            onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
          >
            <option value={5}>5 por página</option>
            <option value={10}>10 por página</option>
            <option value={20}>20 por página</option>
          </select>
        </div>

        <table className="table table-auto table-border w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Monto</th>
              <th>Método</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {paginatedPayments.length > 0 ? (
              paginatedPayments.map((payment, index) => (
                <tr key={payment.id}>
                  <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                  <td>${payment.amount.toFixed(2)}</td>
                  <td>{payment.method}</td>
                  <td>{payment.date}</td>
                  <td>{payment.status}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-light mr-1"
                      onClick={() => alert(`Ver pago ${payment.id}`)}
                    >
                      Ver
                    </button>
                    <button
                      className="btn btn-sm btn-warning mr-1"
                      onClick={() => alert(`Editar pago ${payment.id}`)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => alert(`Eliminar pago ${payment.id}`)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-4">
                  No se encontraron pagos
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex justify-center mt-4 gap-2">
          <button
            className="btn btn-sm btn-light"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
          >
            &lt;
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`btn btn-sm ${
                page === currentPage ? "btn-danger" : "btn-light"
              }`}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          ))}
          <button
            className="btn btn-sm btn-light"
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
          >
            &gt;
          </button>
        </div>
      </div>
    </main>
  );
}
