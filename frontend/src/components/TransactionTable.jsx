import React from 'react';
import './TransactionTable.css';

export default function TransactionTable({ data, loading }) {
  if (loading) {
    return (
      <div className="card loading-card">
        <div className="loading-content">
          <div className="loading-spinner-large"></div>
          <p className="loading-text">Loading transactions...</p>
        </div>
      </div>
    );
  }

  if (!loading && data.length === 0) {
    return (
      <div className="card empty-state">
        <div className="empty-icon">📭</div>
        <p className="empty-text">No transactions found for this selection.</p>
        <p className="empty-subtext">Try adjusting your filters or search terms</p>
      </div>
    );
  }

  return (
    <div className="card transaction-table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Region</th>
            <th>Product</th>
            <th>Category</th>
            <th>Qty</th>
            <th>Final Amount</th>
            <th>Payment</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={row.customerId + '-' + row.productId + '-' + idx}>
              <td>{row.date}</td>
              <td>{row.customerName}</td>
              <td>{row.phoneNumber}</td>
              <td>{row.region}</td>
              <td>{row.productName}</td>
              <td>{row.productCategory}</td>
              <td>{row.quantity}</td>
              <td>{row.finalAmount}</td>
              <td>{row.paymentMethod}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
