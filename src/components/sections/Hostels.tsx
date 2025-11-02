import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { Hostel } from '../../types/database';

export default function HostelsSection() {
  const [records, setRecords] = useState<Hostel[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Hostel>>({
    serial_no: 1,
    name: '',
    hostel_type: '',
    capacity: 0,
    students_residing: 0,
  });

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    const { data, error } = await supabase
      .from('hostels')
      .select('*')
      .order('serial_no', { ascending: true });

    if (error) {
      console.error('Error fetching records:', error);
    } else {
      setRecords(data || []);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      const { error } = await supabase
        .from('hostels')
        .update({ ...formData, updated_at: new Date().toISOString() })
        .eq('id', editingId);

      if (error) {
        console.error('Error updating record:', error);
      } else {
        fetchRecords();
        resetForm();
      }
    } else {
      const { error } = await supabase
        .from('hostels')
        .insert([formData]);

      if (error) {
        console.error('Error creating record:', error);
      } else {
        fetchRecords();
        resetForm();
      }
    }
  };

  const handleEdit = (record: Hostel) => {
    setFormData(record);
    setEditingId(record.id || null);
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this record?')) {
      const { error } = await supabase
        .from('hostels')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting record:', error);
      } else {
        fetchRecords();
      }
    }
  };

  const resetForm = () => {
    setFormData({
      serial_no: records.length + 1,
      name: '',
      hostel_type: '',
      capacity: 0,
      students_residing: 0,
    });
    setIsEditing(false);
    setEditingId(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Hostels</h2>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Hostel</span>
          </button>
        )}
      </div>

      {isEditing && (
        <div className="mb-6 p-6 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-slate-700">
              {editingId ? 'Edit Hostel' : 'New Hostel'}
            </h3>
            <button
              onClick={resetForm}
              className="text-slate-500 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  S.No
                </label>
                <input
                  type="number"
                  value={formData.serial_no}
                  onChange={(e) => setFormData({ ...formData, serial_no: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="1"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Type
                </label>
                <select
                  value={formData.hostel_type}
                  onChange={(e) => setFormData({ ...formData, hostel_type: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="Boys">Boys</option>
                  <option value="Girls">Girls</option>
                  <option value="Co-ed">Co-ed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Capacity
                </label>
                <input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Students Residing
                </label>
                <input
                  type="number"
                  value={formData.students_residing}
                  onChange={(e) => setFormData({ ...formData, students_residing: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <Save className="w-4 h-4" />
                <span>{editingId ? 'Update' : 'Save'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">S.No</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Type</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Capacity</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Residing</th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="px-4 py-3 text-sm text-slate-700">{record.serial_no}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{record.name}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{record.hostel_type}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{record.capacity}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{record.students_residing}</td>
                <td className="px-4 py-3 text-sm text-right">
                  <button
                    onClick={() => handleEdit(record)}
                    className="text-blue-600 hover:text-blue-700 mr-3"
                  >
                    <Edit2 className="w-4 h-4 inline" />
                  </button>
                  <button
                    onClick={() => handleDelete(record.id!)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4 inline" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {records.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No hostels found. Click "Add Hostel" to create one.
          </div>
        )}
      </div>
    </div>
  );
}
