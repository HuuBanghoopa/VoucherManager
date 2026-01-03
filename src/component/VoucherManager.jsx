import React, { useState } from 'react';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import VoucherList from './VoucherList';
import VoucherForm from './VoucherForm';

const VoucherManager = () => {
  // --- 1. STATE DỮ LIỆU ---
  const [vouchers, setVouchers] = useState(
    Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      name: i % 2 === 0 ? 'Noel Discount' : 'Summer Sale',
      discount: i % 2 === 0 ? 30 : 15,
      code: i % 2 === 0 ? `NOEL${i}` : `SUMMER${i}`,
      usageLimit: 100,
      usedCount: i * 2,
      minOrder: 50,
      expiryDate: '2025-06-15'
    }))
  );

  // --- 2. STATE PHÂN TRANG ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; 
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = vouchers.slice(indexOfFirstItem, indexOfLastItem); 
  const totalPages = Math.ceil(vouchers.length / itemsPerPage);

  // --- 3. STATE UI (Modal, Menu) ---
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false); 
  const [currentVoucherId, setCurrentVoucherId] = useState(null); 
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [voucherToDelete, setVoucherToDelete] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  // --- 4. STATE FORM & ERROR ---
  const [formData, setFormData] = useState({
    name: '', discount: '', code: '', usageLimit: '', minOrder: '', expiryDate: ''
  });
  const [errors, setErrors] = useState({});

  // --- LOGIC XỬ LÝ ---
  const toggleMenu = (id) => setOpenMenuId(openMenuId === id ? null : id);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!formData.name.trim()) newErrors.name = "Required";
    if (!formData.discount || Number(formData.discount) <= 0 || Number(formData.discount) > 100) newErrors.discount = "1-100%";
    if (!formData.code.trim()) newErrors.code = "Required";
    if (!formData.usageLimit || Number(formData.usageLimit) <= 0) newErrors.usageLimit = "> 0";
    if (!formData.minOrder || Number(formData.minOrder) < 0) newErrors.minOrder = ">= 0";
    if (!formData.expiryDate) {
        newErrors.expiryDate = "Required";
    } else if (new Date(formData.expiryDate) < today) {
        newErrors.expiryDate = "Future date required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; 
  };

  const handleOpenAdd = () => {
    setIsEditing(false); 
    setFormData({ name: '', discount: '', code: '', usageLimit: '', minOrder: '', expiryDate: '' }); 
    setErrors({});
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setIsEditing(true); 
    setCurrentVoucherId(item.id);
    setFormData({
        name: item.name,
        discount: item.discount.toString(),
        code: item.code,
        usageLimit: item.usageLimit.toString(),
        minOrder: item.minOrder.toString(),
        expiryDate: item.expiryDate
    });
    setErrors({});
    setShowModal(true);
    setOpenMenuId(null); 
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    if (isEditing && currentVoucherId !== null) {
        setVouchers(prev => prev.map(v => v.id === currentVoucherId ? {
            ...v,
            name: formData.name,
            discount: Number(formData.discount),
            code: formData.code,
            usageLimit: Number(formData.usageLimit),
            minOrder: Number(formData.minOrder),
            expiryDate: formData.expiryDate
        } : v));
    } else {
        const newVoucher = {
            id: Date.now(),
            name: formData.name,
            discount: Number(formData.discount),
            code: formData.code,
            usageLimit: Number(formData.usageLimit),
            usedCount: 0,
            minOrder: Number(formData.minOrder),
            expiryDate: formData.expiryDate
        };
        setVouchers([newVoucher, ...vouchers]);
        setCurrentPage(1);
    }
    setShowModal(false);
  };

  const handleDeleteClick = (id) => {
    setVoucherToDelete(id);
    setShowDeleteModal(true);
    setOpenMenuId(null);
  };

  const confirmDelete = () => {
    if (voucherToDelete !== null) {
        setVouchers(prev => prev.filter(v => v.id !== voucherToDelete));
        setShowDeleteModal(false);
        setVoucherToDelete(null);
        if (currentItems.length === 1 && currentPage > 1) {
            setCurrentPage(prev => Math.max(prev - 1, 1));
        }
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50 font-sans text-gray-900" onClick={() => setOpenMenuId(null)}>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Voucher</h1>
        <button onClick={handleOpenAdd} className="flex items-center gap-2 bg-[#FFD130] hover:bg-[#eec225] text-black font-bold px-6 py-2.5 rounded-lg shadow-sm transition-all">
          <Plus size={20} /> Create New Voucher
        </button>
      </div>

      {/* COMPONENT DANH SÁCH */}
      <VoucherList 
        vouchers={currentItems} 
        openMenuId={openMenuId} 
        onToggleMenu={toggleMenu} 
        onEdit={handleEdit} 
        onDelete={handleDeleteClick} 
      />

      {/* COMPONENT PHÂN TRANG */}
      {totalPages > 0 && (
        <div className="flex justify-center mt-6 pb-8">
            <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm bg-white">
                <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="relative inline-flex items-center rounded-l-md px-3 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50">
                    <ChevronLeft size={16} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button key={pageNum} onClick={() => setCurrentPage(pageNum)} className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ring-1 ring-inset ${currentPage === pageNum ? 'bg-black text-white ring-black' : 'text-gray-900 ring-gray-300 hover:bg-gray-50'}`}>
                        {pageNum}
                    </button>
                ))}
                <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className="relative inline-flex items-center rounded-r-md px-3 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50">
                    <ChevronRight size={16} />
                </button>
            </nav>
        </div>
      )}

      {/* COMPONENT MODAL FORM */}
      <VoucherForm 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        isEditing={isEditing} 
        formData={formData} 
        errors={errors} 
        onChange={handleInputChange} 
        onSubmit={handleSubmit}
      />

      {/* MODAL XÓA (Giữ lại ở Manager vì đơn giản) */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
            <div className="bg-white rounded-xl p-6 w-[350px] shadow-2xl text-center animate-scale-up">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Voucher?</h3>
                <p className="text-sm text-gray-500 mb-6">Are you sure you want to delete this voucher? This action cannot be undone.</p>
                <div className="flex gap-3">
                    <button onClick={() => setShowDeleteModal(false)} className="flex-1 py-2 rounded-lg border border-gray-200 text-gray-600 font-bold hover:bg-gray-50">Cancel</button>
                    <button onClick={confirmDelete} className="flex-1 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-bold">Delete</button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default VoucherManager;