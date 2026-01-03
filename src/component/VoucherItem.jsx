import React from 'react';
import { MoreHorizontal, Pencil, Trash } from 'lucide-react';

const VoucherItem = ({ item, isMenuOpen, onToggleMenu, onEdit, onDelete }) => {
  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
      <td className="p-4 pl-6 text-sm font-medium text-gray-800">{item.name}</td>
      <td className="p-4 text-sm text-gray-600">{item.discount}%</td>
      <td className="p-4 text-sm font-bold text-gray-700">{item.code}</td>
      <td className="p-4 text-sm text-gray-600 text-center">{item.usageLimit}</td>
      <td className="p-4 text-sm text-gray-600 text-center">{item.usedCount}</td>
      <td className="p-4 text-sm text-gray-800 font-medium">${item.minOrder}</td>
      <td className="p-4 text-sm text-gray-600">{item.expiryDate}</td>
      <td className="p-4 relative">
        <button 
          onClick={(e) => { e.stopPropagation(); onToggleMenu(item.id); }} 
          className="p-2 hover:bg-gray-100 rounded text-gray-500"
        >
          <MoreHorizontal size={20} />
        </button>
        
        {isMenuOpen && (
          <div className="absolute right-8 top-10 w-32 bg-white rounded-lg shadow-xl border border-gray-100 z-10 overflow-hidden animate-fade-in">
            <button 
              onClick={(e) => { e.stopPropagation(); onEdit(item); }}
              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-yellow-600 hover:bg-yellow-50 font-medium"
            >
              <Pencil size={16} /> Edit
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 font-medium"
            >
              <Trash size={16} /> Delete
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};

export default VoucherItem;