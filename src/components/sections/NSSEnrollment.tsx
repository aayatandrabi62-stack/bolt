import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { NSSEnrollment } from '../../types/database';

export default function NSSEnrollmentSection() {
  const [records, setRecords] = useState<NSSEnrollment[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<NSSEnrollment>>({
    academic_year: '',
    male_students: 0,
    female_students: 0,
    total_students: 0,
  });

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    const { data, error } = await supabase
      .from('nss_enrollment')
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
        .from('nss_enrollment')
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
        .from('nss_enrollment')
        .insert([formData]);

      if (error) {
        console.error('Error creating record:', error);
      } else {
        fetchRecords();
        resetForm();
      }
    }
  };

  const handleEdit = (record: NSSEnrollment) => {
    setFormData(record);
    setEditingId(record.id || null);
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this record?')) {
      const { error } = await supabase
        .from('nss_enrollment')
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
      male_students: 0,
      female_students: 0,
      total_students: 0,
    });
    setIsEditing(false);
    setEditingId(null);
  };

  const updateTotal = (male: number, female: number) => {
    setFormData(prev => ({
      ...prev,
      male_students: male,
      female_students: female,
      total_students: male + female,
    }));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">NSS Enrollment</h2>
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

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Male Students
                </label>
                <input
                  type="number"
                  value={formData.male_students}
                  onChange={(e) => updateTotal(parseInt(e.target.value) || 0, formData.female_students || 0)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Female Students
                </label>
                <input
                  type="number"
                  value={formData.female_students}
                  onChange={(e) => updateTotal(formData.male_students || 0, parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Total Students
                </label>
                <input
                  type="number"
                  value={formData.total_students}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-100"
                  disabled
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
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                Academic Year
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
              <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="px-4 py-3 text-sm text-slate-700">{record.academic_year}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{record.male_students}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{record.female_students}</td>
                <td className="px-4 py-3 text-sm font-medium text-slate-900">{record.total_students}</td>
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
            No records found. Click "Add Record" to create one.
          </div>
        )}
      </div>
    </div>
  );
}
