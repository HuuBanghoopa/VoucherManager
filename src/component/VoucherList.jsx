import React from 'react';
import VoucherItem from './VoucherItem';

const VoucherList = ({ vouchers, openMenuId, onToggleMenu, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 mb-6">
      <table className="w-full text-left border-collapse">
        <thead className="bg-[#EBEBEB]">
          <tr>
            <th className="p-4 text-sm font-semibold text-gray-600 pl-6">Voucher Name</th>
            <th className="p-4 text-sm font-semibold text-gray-600">Discount (%)</th>
            <th className="p-4 text-sm font-semibold text-gray-600">Code</th>
            <th className="p-4 text-sm font-semibold text-gray-600 text-center">Limit</th>
            <th className="p-4 text-sm font-semibold text-gray-600 text-center">Used</th>
            <th className="p-4 text-sm font-semibold text-gray-600">Min Order</th>
            <th className="p-4 text-sm font-semibold text-gray-600">Expiry</th>
            <th className="p-4 text-sm font-semibold text-gray-600"></th>
          </tr>
        </thead>
        <tbody>
          {vouchers.length > 0 ? (
            vouchers.map((item) => (
              <VoucherItem 
                key={item.id} 
                item={item} 
                isMenuOpen={openMenuId === item.id}
                onToggleMenu={onToggleMenu}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          ) : (
            <tr>
              <td colSpan={8} className="p-8 text-center text-gray-500">No vouchers found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default VoucherList;