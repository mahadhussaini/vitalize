import { useState } from 'react'
import { useHealth } from '../contexts/HealthContext'
import {
  Pill,
  Plus,
  Edit,
  Trash2,
  Clock,
  Bell,
  AlertCircle,
  CheckCircle2
} from 'lucide-react'
import { format } from 'date-fns'

const Medications = () => {
  const { medications, addMedication, updateMedication, deleteMedication } = useHealth()

  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: 'daily',
    times: [''],
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    instructions: '',
    reminder: true,
    taken: false
  })

  const frequencies = [
    { value: 'daily', label: 'Daily' },
    { value: 'twice-daily', label: 'Twice Daily' },
    { value: 'three-times-daily', label: 'Three Times Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'as-needed', label: 'As Needed' }
  ]

  const handleSubmit = () => {
    if (!formData.name || !formData.dosage) return

    const medication = {
      ...formData,
      times: formData.times.filter(time => time.trim() !== '')
    }

    if (editingId) {
      updateMedication({ ...medication, id: editingId })
      setEditingId(null)
    } else {
      addMedication(medication)
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: '',
      dosage: '',
      frequency: 'daily',
      times: [''],
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      instructions: '',
      reminder: true,
      taken: false
    })
    setShowAddForm(false)
  }

  const handleEdit = (medication) => {
    setFormData({
      ...medication,
      times: medication.times || ['']
    })
    setEditingId(medication.id)
    setShowAddForm(true)
  }

  const addTimeSlot = () => {
    setFormData(prev => ({
      ...prev,
      times: [...prev.times, '']
    }))
  }

  const updateTimeSlot = (index, value) => {
    setFormData(prev => ({
      ...prev,
      times: prev.times.map((time, i) => i === index ? value : time)
    }))
  }

  const removeTimeSlot = (index) => {
    setFormData(prev => ({
      ...prev,
      times: prev.times.filter((_, i) => i !== index)
    }))
  }

  const toggleTaken = (medicationId) => {
    const medication = medications.find(m => m.id === medicationId)
    if (medication) {
      updateMedication({
        ...medication,
        taken: !medication.taken
      })
    }
  }

  const getFrequencyDisplay = (medication) => {
    switch (medication.frequency) {
      case 'twice-daily':
        return '2x daily'
      case 'three-times-daily':
        return '3x daily'
      case 'weekly':
        return 'Weekly'
      case 'as-needed':
        return 'As needed'
      default:
        return 'Daily'
    }
  }

  const isMedicationDue = (medication) => {
    // Simple check for demonstration - in real app, this would be more sophisticated
    const now = new Date()
    const currentHour = now.getHours()
    const currentMinute = now.getMinutes()

    if (!medication.times || medication.times.length === 0) return false

    return medication.times.some(time => {
      const [hours, minutes] = time.split(':').map(Number)
      const timeDiff = Math.abs((currentHour * 60 + currentMinute) - (hours * 60 + minutes))
      return timeDiff <= 30 // Within 30 minutes
    })
  }

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-1">
      <div className="text-center">
        <div className="inline-flex p-3 bg-green-100 dark:bg-green-900/20 rounded-full mb-3 sm:mb-4">
          <Pill className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Medications
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
          Track your medications, dosages, and reminders
        </p>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary flex items-center justify-center space-x-2 py-3 px-4 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>{showAddForm ? 'Cancel' : 'Add Medication'}</span>
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="card p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {editingId ? 'Edit Medication' : 'Add New Medication'}
          </h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Medication Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="e.g., Aspirin"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Dosage
                </label>
                <input
                  type="text"
                  value={formData.dosage}
                  onChange={(e) => setFormData(prev => ({ ...prev, dosage: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="e.g., 100mg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Frequency
                </label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData(prev => ({ ...prev, frequency: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                >
                  {frequencies.map(freq => (
                    <option key={freq.value} value={freq.value}>{freq.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                />
              </div>
            </div>

            {/* Time slots */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Time Slots
              </label>
              <div className="space-y-2">
                {formData.times.map((time, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => updateTimeSlot(index, e.target.value)}
                      className="input-field text-sm sm:text-base touch-manipulation flex-1"
                    />
                    {formData.times.length > 1 && (
                      <button
                        onClick={() => removeTimeSlot(index)}
                        className="p-2 text-red-500 hover:text-red-700 transition-colors touch-manipulation"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={addTimeSlot}
                  className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium touch-manipulation"
                >
                  + Add another time
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Special Instructions
              </label>
              <textarea
                value={formData.instructions}
                onChange={(e) => setFormData(prev => ({ ...prev, instructions: e.target.value }))}
                rows={3}
                className="input-field resize-none text-sm sm:text-base touch-manipulation"
                placeholder="e.g., Take with food, avoid alcohol, etc."
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="reminder"
                checked={formData.reminder}
                onChange={(e) => setFormData(prev => ({ ...prev, reminder: e.target.checked }))}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 touch-manipulation"
              />
              <label htmlFor="reminder" className="text-sm text-gray-700 dark:text-gray-300">
                Enable reminders
              </label>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={resetForm}
                className="btn-secondary py-2 px-4 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.name || !formData.dosage}
                className="btn-primary py-2 px-6 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
              >
                {editingId ? 'Update' : 'Add'} Medication
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Medications List */}
      <div className="space-y-4">
        {medications.length === 0 ? (
          <div className="card p-8 text-center">
            <Pill className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              No medications added yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start tracking your medications to stay on top of your health regimen
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary touch-manipulation hover:scale-105 active:scale-95"
            >
              Add Your First Medication
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {medications.map((medication) => (
              <div key={medication.id} className="card p-4 sm:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                        {medication.name}
                      </h3>
                      {isMedicationDue(medication) && medication.reminder && (
                        <Bell className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {medication.dosage} • {getFrequencyDisplay(medication)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 ml-2">
                    <button
                      onClick={() => handleEdit(medication)}
                      className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-manipulation"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteMedication(medication.id)}
                      className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors touch-manipulation"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {medication.times && medication.times.length > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center space-x-1 mb-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Times:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {medication.times.map((time, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-xs rounded">
                          {time || 'Not set'}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {medication.instructions && (
                  <div className="mb-4">
                    <div className="flex items-center space-x-1 mb-1">
                      <AlertCircle className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Instructions:</span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {medication.instructions}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Started: {format(new Date(medication.startDate), 'MMM dd, yyyy')}
                  </div>
                  <button
                    onClick={() => toggleTaken(medication.id)}
                    className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium transition-colors touch-manipulation ${
                      medication.taken
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{medication.taken ? 'Taken' : 'Mark as taken'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Medications
