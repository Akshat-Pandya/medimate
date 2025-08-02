// import React from "react";

// const ProfileSetup = () => {
//   return (
//     <div className="p-5">
//       <h1 className="text-2xl font-bold">ProfileSetup</h1>
//     </div>
//   );
// };

// export default ProfileSetup;

import React, { useState } from 'react';
import { User, Heart, Phone, FileText, Save, Check } from 'lucide-react';

const ProfileSetup = () => {
  const [formData, setFormData] = useState({
    // Basic Info
    fullName: 'Priya Sharma',
    age: '28',
    gender: 'Female',
    height: '165',
    weight: '58',
    bloodGroup: 'O+',
    
    // Lifestyle Details
    smoking: 'No',
    alcohol: 'No',
    exerciseFrequency: 'Weekly',
    dietType: 'Vegetarian',
    
    // Medical History
    knownConditions: ['Hypertension', 'Anxiety'],
    allergies: 'Peanuts, Shellfish, Dust mites',
    currentMedications: 'Amlodipine 5mg once daily, Vitamin D3 1000 IU weekly',
    
    // Contact & Emergency
    mobileNumber: '+91 9876543210',
    email: 'priya.sharma@email.com',
    emergencyContactName: 'Rajesh Sharma (Father)',
    emergencyContactNumber: '+91 9123456789'
  });

  const [activeSection, setActiveSection] = useState(0);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleConditionToggle = (condition) => {
    setFormData(prev => ({
      ...prev,
      knownConditions: prev.knownConditions.includes(condition)
        ? prev.knownConditions.filter(c => c !== condition)
        : [...prev.knownConditions, condition]
    }));
  };

  const sections = [
    { id: 0, title: 'Basic Information', icon: User },
    { id: 1, title: 'Lifestyle Details', icon: Heart },
    { id: 2, title: 'Medical History', icon: FileText },
    { id: 3, title: 'Contact & Emergency', icon: Phone }
  ];

  const medicalConditions = [
    'Diabetes', 'Hypertension', 'Heart Disease', 'Asthma', 'Arthritis', 
    'Thyroid Disorders', 'High Cholesterol', 'Kidney Disease', 'Depression', 'Anxiety'
  ];

  const renderBasicInfo = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => handleInputChange('fullName', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            placeholder="Enter your full name"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Age *</label>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => handleInputChange('age', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            placeholder="Enter your age"
            min="1"
            max="120"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Gender *</label>
          <select
            value={formData.gender}
            onChange={(e) => handleInputChange('gender', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Height (cm)</label>
          <input
            type="number"
            value={formData.height}
            onChange={(e) => handleInputChange('height', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            placeholder="170"
            min="50"
            max="250"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Weight (kg)</label>
          <input
            type="number"
            value={formData.weight}
            onChange={(e) => handleInputChange('weight', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            placeholder="70"
            min="20"
            max="300"
          />
        </div>
      </div>

      <div className="w-full md:w-1/3">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Group</label>
        <select
          value={formData.bloodGroup}
          onChange={(e) => handleInputChange('bloodGroup', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
        >
          <option value="">Select Blood Group</option>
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
    </div>
  );

  const renderLifestyleDetails = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Smoking</label>
          <div className="flex gap-4">
            {['Yes', 'No'].map(option => (
              <label key={option} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="smoking"
                  value={option}
                  checked={formData.smoking === option}
                  onChange={(e) => handleInputChange('smoking', e.target.value)}
                  className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-500"
                />
                <span className="ml-2 text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Alcohol</label>
          <div className="flex gap-4">
            {['Yes', 'No'].map(option => (
              <label key={option} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="alcohol"
                  value={option}
                  checked={formData.alcohol === option}
                  onChange={(e) => handleInputChange('alcohol', e.target.value)}
                  className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-500"
                />
                <span className="ml-2 text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Exercise Frequency</label>
          <select
            value={formData.exerciseFrequency}
            onChange={(e) => handleInputChange('exerciseFrequency', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
          >
            <option value="">Select Frequency</option>
            <option value="None">None</option>
            <option value="Weekly">Weekly</option>
            <option value="Daily">Daily</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Diet Type</label>
          <select
            value={formData.dietType}
            onChange={(e) => handleInputChange('dietType', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
          >
            <option value="">Select Diet Type</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
            <option value="Vegan">Vegan</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderMedicalHistory = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">Known Medical Conditions</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {medicalConditions.map(condition => (
            <label key={condition} className="flex items-center cursor-pointer p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <input
                type="checkbox"
                checked={formData.knownConditions.includes(condition)}
                onChange={() => handleConditionToggle(condition)}
                className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
              />
              <span className="ml-2 text-sm text-gray-700">{condition}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Allergies</label>
        <textarea
          value={formData.allergies}
          onChange={(e) => handleInputChange('allergies', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
          placeholder="List any known allergies (food, medication, environmental, etc.)"
          rows="3"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Current Medications</label>
        <textarea
          value={formData.currentMedications}
          onChange={(e) => handleInputChange('currentMedications', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
          placeholder="List current medications with dosage (e.g., Metformin 500mg twice daily)"
          rows="3"
        />
      </div>
    </div>
  );

  const renderContactInfo = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number *</label>
          <input
            type="tel"
            value={formData.mobileNumber}
            onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            placeholder="+91 9876543210"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            placeholder="your.email@example.com"
          />
        </div>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-red-800 mb-4">Emergency Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Name *</label>
            <input
              type="text"
              value={formData.emergencyContactName}
              onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
              placeholder="Emergency contact name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Number *</label>
            <input
              type="tel"
              value={formData.emergencyContactNumber}
              onChange={(e) => handleInputChange('emergencyContactNumber', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
              placeholder="+91 9876543210"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 0: return renderBasicInfo();
      case 1: return renderLifestyleDetails();
      case 2: return renderMedicalHistory();
      case 3: return renderContactInfo();
      default: return renderBasicInfo();
    }
  };

  const handleSave = () => {
    // Here you would typically save the data to your backend
    console.log('Profile data:', formData);
    alert('Profile saved successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">MediMate</h1>
              <p className="text-sm text-gray-600">Complete Your Health Profile</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Progress Steps */}
          <div className="bg-gradient-to-r from-teal-500 to-teal-600 px-6 py-4">
            <div className="flex justify-between items-center">
              {sections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <div key={section.id} className="flex items-center">
                    <button
                      onClick={() => setActiveSection(index)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                        activeSection === index
                          ? 'bg-white text-teal-600 shadow-lg'
                          : 'text-teal-100 hover:text-white hover:bg-teal-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="hidden md:block font-medium">{section.title}</span>
                    </button>
                    {index < sections.length - 1 && (
                      <div className="hidden md:block w-8 h-0.5 bg-teal-300 mx-2"></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form Content */}
          <div className="p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {sections[activeSection].title}
              </h2>
              <div className="w-20 h-1 bg-teal-500 rounded"></div>
            </div>

            {renderSection()}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-12 pt-6 border-t border-gray-200">
              <button
                onClick={() => setActiveSection(Math.max(0, activeSection - 1))}
                disabled={activeSection === 0}
                className="px-6 py-3 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              <div className="flex gap-3">
                {activeSection < sections.length - 1 ? (
                  <button
                    onClick={() => setActiveSection(activeSection + 1)}
                    className="px-8 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
                  >
                    Next
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ) : (
                  <button
                    onClick={handleSave}
                    className="px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            Your information is secure and will be used only for providing personalized health recommendations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;


// 🧠 APIs Used in This Page
// ➤ POST /api/profile
// To submit or create a new profile.

// ➤ GET /api/profile
// To fetch existing profile data if already submitted.

// (Optional for future)
// PUT /api/profile — to update existing data.