import React from 'react';
import type { Order } from './App';

type SelectedStatus = 'all' | 'received' | 'in_cleaning' | 'ready' | 'delivered';

interface Props {
  orders: Order[];
  selectedStatus: SelectedStatus;
}

const statusLabel: Record<string, string> = {
  received: 'Received',
  in_cleaning: 'In Cleaning',
  ready: 'Ready for Pickup',
  delivered: 'Delivered',
};

export const OrdersList: React.FC<Props> = ({ orders, selectedStatus }) => {
  if (orders.length === 0) {
    return <p>No active orders.</p>;
  }

  // Filter garments per order according to selectedStatus
  const ordersWithFilteredGarments = orders
    .map((order) => ({
      ...order,
      garments: selectedStatus === 'all' ? order.garments : order.garments.filter((g) => g.status === selectedStatus),
    }))
    .filter((o) => o.garments.length > 0);

  const totalMatched = ordersWithFilteredGarments.reduce((sum, o) => sum + o.garments.length, 0);

  if (totalMatched === 0) {
    return <p>No garments match the selected status.</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {ordersWithFilteredGarments.map((order) => (
        <div
          key={order.id}
          style={{
            border: '1px solid #ccc',
            borderRadius: 4,
            padding: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>{order.id}</strong>
            <span>{order.customerName}</span>
          </div>
          <small>Created: {new Date(order.createdAt).toLocaleString()}</small>
          <ul>
            {order.garments.map((g) => (
              <li key={g.id}>
                {g.description} - <em>{statusLabel[g.status] ?? g.status}</em>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
