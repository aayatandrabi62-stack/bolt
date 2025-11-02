import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, DollarSign } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { Placement } from '../../types/database';

export default function PlacementsSection() {
  const [records, setRecords] = useState<Placement[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Placement>>({
    academic_year: '',
    has_placement_cell: false,
    male_placed: 0,
    female_placed: 0,
    total_placed: 0,
    median_salary: 0,
  });

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    const { data, error } = await supabase
      .from('placements')
      .select('*')
      .order('academic_year', { ascending: false });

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
        .from('placements')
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
        .from('placements')
        .insert([formData]);

      if (error) {
        console.error('Error creating record:', error);
      } else {
        fetchRecords();
        resetForm();
      }
    }
  };

  const handleEdit = (record: Placement) => {
    setFormData(record);
    setEditingId(record.id || null);
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this record?')) {
      const { error } = await supabase
        .from('placements')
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
      academic_year: '',
      has_placement_cell: false,
      male_placed: 0,
      female_placed: 0,
      total_placed: 0,
      median_salary: 0,
    });
    setIsEditing(false);
    setEditingId(null);
  };

  const updateTotal = (male: number, female: number) => {
    setFormData(prev => ({
      ...prev,
      male_placed: male,
      female_placed: female,
      total_placed: male + female,
    }));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Placement Details</h2>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Record</span>
          </button>
        )}
      </div>

      {isEditing && (
        <div className="mb-6 p-6 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-slate-700">
              {editingId ? 'Edit Record' : 'New Record'}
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
                  Academic Year
                </label>
                <input
                  type="text"
                  value={formData.academic_year}
                  onChange={(e) => setFormData({ ...formData, academic_year: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="2023-2024"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.has_placement_cell}
                    onChange={(e) => setFormData({ ...formData, has_placement_cell: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    Has Placement Cell
                  </span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Male Students Placed
                </label>
                <input
                  type="number"
                  value={formData.male_placed}
                  onChange={(e) => updateTotal(parseInt(e.target.value) || 0, formData.female_placed || 0)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Female Students Placed
                </label>
                <input
                  type="number"
                  value={formData.female_placed}
                  onChange={(e) => updateTotal(formData.male_placed || 0, parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Total Students Placed
                </label>
                <input
                  type="number"
                  value={formData.total_placed}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-100"
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Median Annual Salary
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="number"
                    value={formData.median_salary}
                    onChange={(e) => setFormData({ ...formData, median_salary: parseFloat(e.target.value) || 0 })}
                    className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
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
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                Academic Year
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                Placement Cell
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                Male
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                Female
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                Total
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                Median Salary
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="px-4 py-3 text-sm text-slate-700">{record.academic_year}</td>
                <td className="px-4 py-3 text-sm">
                  <span className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                    record.has_placement_cell
                      ? 'bg-green-100 text-green-700'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {record.has_placement_cell ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-slate-700">{record.male_placed}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{record.female_placed}</td>
                <td className="px-4 py-3 text-sm font-medium text-slate-900">{record.total_placed}</td>
                <td className="px-4 py-3 text-sm text-slate-700">
                  ${record.median_salary.toLocaleString()}
                </td>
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
            No placement records found. Click "Add Record" to create one.
          </div>
        )}
      </div>
    </div>
  );
}
