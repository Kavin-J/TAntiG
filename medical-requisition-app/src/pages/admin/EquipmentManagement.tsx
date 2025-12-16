import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { equipmentService } from '../../services/equipmentService';
import type { Equipment } from '../../types';
import { Plus, Edit2, Trash2, Search, Loader2, X } from 'lucide-react';
import { cn } from '../../lib/cn';

export default function EquipmentManagementPage() {
    const [items, setItems] = useState<Equipment[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<Equipment | null>(null);

    // Form handling
    const { register, handleSubmit, reset, setValue } = useForm<Omit<Equipment, 'id'>>();

    const fetchEquipment = async () => {
        try {
            const data = await equipmentService.getAll();
            setItems(data);
        } catch (error) {
            console.error("Failed to fetch equipment", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEquipment();
    }, []);

    const openModal = (item?: Equipment) => {
        if (item) {
            setEditingItem(item);
            setValue('name', item.name);
            setValue('category', item.category);
            setValue('description', item.description);
            setValue('imageUrl', item.imageUrl);
            setValue('stock', item.stock);
            setValue('unit', item.unit);
            setValue('status', item.status);
        } else {
            setEditingItem(null);
            reset();
            setValue('status', 'AVAILABLE'); // Default
        }
        setIsModalOpen(true);
    };

    const onSubmit = async (data: Omit<Equipment, 'id'>) => {
        try {
            // Convert stock to number if it comes as string from input
            const payload = { ...data, stock: Number(data.stock) };

            if (editingItem) {
                await equipmentService.update(editingItem.id, payload);
            } else {
                await equipmentService.create(payload);
            }
            await fetchEquipment();
            setIsModalOpen(false);
            reset();
        } catch (error) {
            console.error("Failed to save", error);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            await equipmentService.delete(id);
            await fetchEquipment();
        }
    };

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Equipment Management</h1>
                    <p className="text-slate-500">Add, edit, or remove medical equipment.</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-sm"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add Equipment
                </button>
            </div>

            {/* Search */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative">
                <Search className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search equipment..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Table */}
            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
                </div>
            ) : (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name/Category</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Stock</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-200">
                                {filteredItems.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <img src={item.imageUrl} alt="" className="h-10 w-10 rounded-full object-cover mr-3 bg-slate-100" />
                                                <div>
                                                    <div className="text-sm font-medium text-slate-900">{item.name}</div>
                                                    <div className="text-xs text-slate-500">{item.category}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={cn(
                                                "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                                                item.status === 'AVAILABLE' ? "bg-green-100 text-green-800" :
                                                    item.status === 'LOW_STOCK' ? "bg-yellow-100 text-yellow-800" :
                                                        "bg-red-100 text-red-800"
                                            )}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-slate-500">
                                            {item.stock} {item.unit}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button onClick={() => openModal(item)} className="text-primary-600 hover:text-primary-900 mr-4">
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-slate-800">{editingItem ? 'Edit Equipment' : 'Add New Equipment'}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                    <input {...register('name', { required: true })} className="w-full p-2 border rounded-md" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                                    <select {...register('category')} className="w-full p-2 border rounded-md bg-white">
                                        <option value="Diagnostic">Diagnostic</option>
                                        <option value="PPE">PPE</option>
                                        <option value="Surgical">Surgical</option>
                                        <option value="First Aid">First Aid</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                                    <select {...register('status')} className="w-full p-2 border rounded-md bg-white">
                                        <option value="AVAILABLE">Available</option>
                                        <option value="LOW_STOCK">Low Stock</option>
                                        <option value="OUT_OF_STOCK">Out of Stock</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Stock</label>
                                    <input type="number" {...register('stock', { required: true })} className="w-full p-2 border rounded-md" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Unit</label>
                                    <input {...register('unit', { required: true })} className="w-full p-2 border rounded-md" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
                                    <input {...register('imageUrl')} className="w-full p-2 border rounded-md" placeholder="https://..." />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                                    <textarea {...register('description')} rows={3} className="w-full p-2 border rounded-md" />
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end space-x-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
