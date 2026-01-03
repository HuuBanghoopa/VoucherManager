import React from 'react';
import { X, AlertCircle } from 'lucide-react';

const VoucherForm = ({ isOpen, onClose, isEditing, formData, errors, onChange, onSubmit }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
      <div className="bg-white rounded-xl w-[450px] shadow-2xl p-6 relative animate-scale-up">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
        
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          {isEditing ? 'Edit Voucher' : 'Add New Voucher'}
        </h2>
        
        <div className="space-y-4">
          <InputGroup label="Voucher Name" name="name" value={formData.name} onChange={onChange} error={errors.name} placeholder="Enter Name"/>
          <InputGroup label="Discount (%)" name="discount" type="number" value={formData.discount} onChange={onChange} error={errors.discount} placeholder="0"/>
          <InputGroup label="Voucher Code" name="code" value={formData.code} onChange={onChange} error={errors.code} placeholder="Enter Code"/>
          <InputGroup label="Usage Limit" name="usageLimit" type="number" value={formData.usageLimit} onChange={onChange} error={errors.usageLimit} placeholder="1"/>
          <InputGroup label="Min. Order Value" name="minOrder" type="number" value={formData.minOrder} onChange={onChange} error={errors.minOrder} placeholder="0"/>
          <InputGroup label="Expiry Date" name="expiryDate" type="date" value={formData.expiryDate} onChange={onChange} error={errors.expiryDate} />
          
          <button 
            onClick={onSubmit} 
            className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white font-bold py-3 rounded-lg mt-4 shadow-blue-200 shadow-md transition-all"
          >
            {isEditing ? 'Update Voucher' : 'Add Voucher'}
          </button>
        </div>
      </div>
    </div>
  );
};

// Component con hỗ trợ Input (chỉ dùng nội bộ file này)
const InputGroup = ({ label, error, ...props }) => (
  <div className="space-y-1 text-left">
    <label className="text-sm text-gray-500 font-semibold">{label}</label>
    <input 
      {...props} 
      className={`w-full border rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500 ${error ? 'border-red-500' : 'border-gray-200'}`}
    />
    {error && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={12}/> {error}</p>}
  </div>
);

export default VoucherForm;