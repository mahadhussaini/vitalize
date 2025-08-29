import { useState } from 'react'
import { useHealth } from '../contexts/HealthContext'
import {
  Shield,
  Plus,
  Edit,
  Trash2,
  Phone,
  Mail,
  MapPin,
  User
} from 'lucide-react'

const EmergencyInfo = () => {
  const { emergencyContacts, addEmergencyContact, updateEmergencyContact, deleteEmergencyContact } = useHealth()

  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    relationship: '',
    phone: '',
    email: '',
    address: '',
    isPrimary: false
  })

  // Mock medical info - in a real app, this would come from user profile
  const [medicalInfo, setMedicalInfo] = useState({
    bloodType: '',
    allergies: '',
    medications: '',
    conditions: '',
    emergencyNotes: '',
    doctorName: '',
    doctorPhone: '',
    insuranceProvider: '',
    insuranceNumber: ''
  })

  const handleSubmit = () => {
    if (!formData.name || !formData.phone) return

    const contact = {
      ...formData
    }

    if (editingId) {
      updateEmergencyContact({ ...contact, id: editingId })
      setEditingId(null)
    } else {
      addEmergencyContact(contact)
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: '',
      relationship: '',
      phone: '',
      email: '',
      address: '',
      isPrimary: false
    })
    setShowAddForm(false)
  }

  const handleEdit = (contact) => {
    setFormData(contact)
    setEditingId(contact.id)
    setShowAddForm(true)
  }

  const handleMedicalInfoUpdate = (field, value) => {
    setMedicalInfo(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const relationships = [
    'Spouse/Partner',
    'Parent',
    'Child',
    'Sibling',
    'Friend',
    'Neighbor',
    'Doctor',
    'Other'
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-1">
      <div className="text-center">
        <div className="inline-flex p-3 bg-red-100 dark:bg-red-900/20 rounded-full mb-3 sm:mb-4">
          <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 dark:text-red-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Emergency Information
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
          Keep your emergency contacts and medical information readily available
        </p>
      </div>

      {/* Medical Information Card */}
      <div className="card p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Medical Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Blood Type
            </label>
            <select
              value={medicalInfo.bloodType}
              onChange={(e) => handleMedicalInfoUpdate('bloodType', e.target.value)}
              className="input-field text-sm sm:text-base touch-manipulation"
            >
              <option value="">Select blood type</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Primary Doctor
            </label>
            <input
              type="text"
              value={medicalInfo.doctorName}
              onChange={(e) => handleMedicalInfoUpdate('doctorName', e.target.value)}
              className="input-field text-sm sm:text-base touch-manipulation"
              placeholder="Dr. Smith"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-300 mb-2">
              Doctor&apos;s Phone
            </label>
            <input
              type="tel"
              value={medicalInfo.doctorPhone}
              onChange={(e) => handleMedicalInfoUpdate('doctorPhone', e.target.value)}
              className="input-field text-sm sm:text-base touch-manipulation"
              placeholder="(555) 123-4567"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Insurance Provider
            </label>
            <input
              type="text"
              value={medicalInfo.insuranceProvider}
              onChange={(e) => handleMedicalInfoUpdate('insuranceProvider', e.target.value)}
              className="input-field text-sm sm:text-base touch-manipulation"
              placeholder="Blue Cross Blue Shield"
            />
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Known Allergies
            </label>
            <textarea
              value={medicalInfo.allergies}
              onChange={(e) => handleMedicalInfoUpdate('allergies', e.target.value)}
              rows={2}
              className="input-field resize-none text-sm sm:text-base touch-manipulation"
              placeholder="e.g., Penicillin, peanuts, pollen..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Current Medications
            </label>
            <textarea
              value={medicalInfo.medications}
              onChange={(e) => handleMedicalInfoUpdate('medications', e.target.value)}
              rows={2}
              className="input-field resize-none text-sm sm:text-base touch-manipulation"
              placeholder="List your current medications and dosages..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Medical Conditions
            </label>
            <textarea
              value={medicalInfo.conditions}
              onChange={(e) => handleMedicalInfoUpdate('conditions', e.target.value)}
              rows={2}
              className="input-field resize-none text-sm sm:text-base touch-manipulation"
              placeholder="e.g., Diabetes, hypertension, asthma..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Emergency Notes
            </label>
            <textarea
              value={medicalInfo.emergencyNotes}
              onChange={(e) => handleMedicalInfoUpdate('emergencyNotes', e.target.value)}
              rows={3}
              className="input-field resize-none text-sm sm:text-base touch-manipulation"
              placeholder="Important information for emergency responders (implants, DNR orders, etc.)..."
            />
          </div>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
            Emergency Contacts
          </h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary flex items-center justify-center space-x-2 py-2 px-4 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{showAddForm ? 'Cancel' : 'Add Contact'}</span>
          </button>
        </div>

        {/* Add/Edit Contact Form */}
        {showAddForm && (
          <div className="card p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {editingId ? 'Edit Contact' : 'Add Emergency Contact'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Relationship
                </label>
                <select
                  value={formData.relationship}
                  onChange={(e) => setFormData(prev => ({ ...prev, relationship: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                >
                  <option value="">Select relationship</option>
                  {relationships.map(rel => (
                    <option key={rel} value={rel}>{rel}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Address (Optional)
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                rows={2}
                className="input-field resize-none text-sm sm:text-base touch-manipulation"
                placeholder="123 Main St, City, State, ZIP"
              />
            </div>

            <div className="flex items-center space-x-2 mt-4">
              <input
                type="checkbox"
                id="isPrimary"
                checked={formData.isPrimary}
                onChange={(e) => setFormData(prev => ({ ...prev, isPrimary: e.target.checked }))}
                className="rounded border-gray-300 text-red-600 focus:ring-red-500 touch-manipulation"
              />
              <label htmlFor="isPrimary" className="text-sm text-gray-700 dark:text-gray-300">
                Set as primary emergency contact
              </label>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={resetForm}
                className="btn-secondary py-2 px-4 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.name || !formData.phone}
                className="btn-primary py-2 px-6 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
              >
                {editingId ? 'Update' : 'Add'} Contact
              </button>
            </div>
          </div>
        )}

        {/* Contacts List */}
        {emergencyContacts.length === 0 ? (
          <div className="card p-8 text-center">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              No emergency contacts added
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Add trusted contacts who can be reached in case of emergency
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary touch-manipulation hover:scale-105 active:scale-95"
            >
              Add Emergency Contact
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emergencyContacts.map((contact) => (
              <div key={contact.id} className={`card p-4 sm:p-6 ${contact.isPrimary ? 'border-2 border-red-200 dark:border-red-800' : ''}`}>
                {contact.isPrimary && (
                  <div className="inline-flex items-center px-2 py-1 mb-3 text-xs font-medium text-red-800 bg-red-100 dark:bg-red-900/20 dark:text-red-400 rounded-full">
                    <Shield className="w-3 h-3 mr-1" />
                    Primary Contact
                  </div>
                )}

                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {contact.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {contact.relationship}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 ml-2">
                    <button
                      onClick={() => handleEdit(contact)}
                      className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-manipulation"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteEmergencyContact(contact.id)}
                      className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors touch-manipulation"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-sm sm:text-base text-blue-600 dark:text-blue-400 hover:underline touch-manipulation"
                    >
                      {contact.phone}
                    </a>
                  </div>

                  {contact.email && (
                    <div className="flex items-center space-x-3">
                      <Mail className="w-4 h-4 text-gray-500 flex-shrink-0" />
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm sm:text-base text-blue-600 dark:text-blue-400 hover:underline touch-manipulation truncate"
                      >
                        {contact.email}
                      </a>
                    </div>
                  )}

                  {contact.address && (
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300">
                        {contact.address}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Emergency Resources */}
      <div className="card p-4 sm:p-6 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800">
        <h2 className="text-lg sm:text-xl font-semibold text-red-900 dark:text-red-100 mb-4">
          Emergency Resources
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">Emergency Services</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Call 911 for immediate medical emergencies</p>
            <a
              href="tel:911"
              className="inline-flex items-center text-sm font-medium text-red-600 dark:text-red-400 hover:underline touch-manipulation"
            >
              <Phone className="w-4 h-4 mr-1" />
              Call 911
            </a>
          </div>

          <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">Poison Control</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">For poisoning emergencies</p>
            <a
              href="tel:1-800-222-1222"
              className="inline-flex items-center text-sm font-medium text-red-600 dark:text-red-400 hover:underline touch-manipulation"
            >
              <Phone className="w-4 h-4 mr-1" />
              1-800-222-1222
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmergencyInfo
