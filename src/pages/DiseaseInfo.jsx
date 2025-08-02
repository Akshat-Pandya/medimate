// import React from "react";

// const DiseaseInfo = () => {
//   return (
//     <div className="p-5">
//       <h1 className="text-2xl font-bold">DiseaseInfo</h1>
//     </div>
//   );
// };

// export default DiseaseInfo;

import React, { useState, useEffect } from "react";
import { Search, Heart, Shield, AlertCircle, Stethoscope, Clock, ChevronRight, TrendingUp, History } from "lucide-react";
import healthcareImg from '../assets/healthcare.jpg';


const DiseaseInfo = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Sample disease data
  const diseaseDatabase = {
    diabetes: {
      name: "Diabetes Mellitus",
      description: "A group of metabolic disorders characterized by high blood sugar levels over a prolonged period.",
      symptoms: [
        "Increased thirst and urination",
        "Unexplained weight loss",
        "Fatigue and weakness",
        "Blurred vision",
        "Slow-healing wounds",
        "Frequent infections"
      ],
      causes: [
        "Genetic predisposition",
        "Sedentary lifestyle",
        "Poor diet high in processed foods",
        "Obesity",
        "Age (Type 2 typically after 45)",
        "Autoimmune destruction of pancreatic cells (Type 1)"
      ],
      prevention: [
        "Maintain a healthy weight",
        "Exercise regularly (150 minutes/week)",
        "Eat a balanced diet rich in fiber",
        "Limit processed and sugary foods",
        "Regular health screenings",
        "Manage stress levels"
      ],
      treatment: [
        "Blood glucose monitoring",
        "Insulin therapy (Type 1, some Type 2)",
        "Oral medications (Metformin, etc.)",
        "Dietary modifications",
        "Regular exercise program",
        "Continuous glucose monitoring"
      ],
      whenToSeeDr: [
        "Blood sugar consistently above 200 mg/dL",
        "Symptoms of diabetic ketoacidosis",
        "Frequent urination and excessive thirst",
        "Unexplained weight loss",
        "Wounds that won't heal",
        "Vision changes"
      ]
    },
    hypertension: {
      name: "Hypertension (High Blood Pressure)",
      description: "A condition where blood pressure in arteries is persistently elevated, often called the 'silent killer'.",
      symptoms: [
        "Often no symptoms (silent killer)",
        "Headaches",
        "Shortness of breath",
        "Nosebleeds",
        "Chest pain",
        "Vision problems"
      ],
      causes: [
        "Family history",
        "Age (risk increases with age)",
        "High sodium intake",
        "Lack of physical activity",
        "Obesity",
        "Excessive alcohol consumption",
        "Stress",
        "Kidney disease"
      ],
      prevention: [
        "Maintain healthy weight",
        "Reduce sodium intake (<2,300mg/day)",
        "Exercise regularly",
        "Limit alcohol consumption",
        "Quit smoking",
        "Manage stress",
        "Get adequate sleep"
      ],
      treatment: [
        "ACE inhibitors",
        "Beta-blockers",
        "Diuretics",
        "Calcium channel blockers",
        "Lifestyle modifications",
        "Regular blood pressure monitoring"
      ],
      whenToSeeDr: [
        "Blood pressure >140/90 mmHg consistently",
        "Severe headaches",
        "Chest pain",
        "Difficulty breathing",
        "Vision problems",
        "Irregular heartbeat"
      ]
    },
    asthma: {
      name: "Asthma",
      description: "A chronic respiratory condition where airways become inflamed, narrow, and produce extra mucus.",
      symptoms: [
        "Wheezing",
        "Shortness of breath",
        "Chest tightness",
        "Persistent cough",
        "Difficulty sleeping due to breathing",
        "Fatigue during physical activity"
      ],
      causes: [
        "Genetic factors",
        "Environmental allergens",
        "Respiratory infections",
        "Air pollution",
        "Weather changes",
        "Strong emotions or stress",
        "Physical activity"
      ],
      prevention: [
        "Identify and avoid triggers",
        "Keep indoor air clean",
        "Get vaccinated (flu, pneumonia)",
        "Maintain healthy weight",
        "Exercise within limits",
        "Take prescribed medications"
      ],
      treatment: [
        "Quick-relief inhalers (albuterol)",
        "Long-term control medications",
        "Corticosteroids",
        "Leukotriene modifiers",
        "Allergy medications",
        "Bronchial thermoplasty (severe cases)"
      ],
      whenToSeeDr: [
        "Frequent use of quick-relief inhaler",
        "Worsening symptoms despite medication",
        "Severe asthma attack",
        "Unable to perform daily activities",
        "Peak flow readings in red zone",
        "Signs of respiratory distress"
      ]
    }
  };

  const popularDiseases = ["diabetes", "hypertension", "asthma", "depression", "arthritis", "migraine"];

  const handleSearch = (term) => {
    const normalizedTerm = term.toLowerCase();
    const disease = diseaseDatabase[normalizedTerm];
    
    if (disease) {
      setSelectedDisease({ ...disease, key: normalizedTerm });
      // Add to recent searches
      setRecentSearches(prev => {
        const filtered = prev.filter(item => item !== term);
        return [term, ...filtered].slice(0, 5);
      });
    } else {
      setSelectedDisease({
        name: term,
        description: "Disease information not available in our database.",
        symptoms: ["Information not available"],
        causes: ["Information not available"],
        prevention: ["Information not available"],
        treatment: ["Consult with healthcare professional"],
        whenToSeeDr: ["For any concerning symptoms"]
      });
    }
    setSearchTerm("");
    setShowSuggestions(false);
  };

  const getSuggestions = () => {
    if (!searchTerm) return [];
    return Object.keys(diseaseDatabase).filter(disease =>
      disease.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const InfoSection = ({ icon: Icon, title, items, bgColor, iconColor }) => (
    <div className={`${bgColor} rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl`}>
      <div className="flex items-center mb-4">
        <div className={`${iconColor} p-3 rounded-lg mr-4`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <ChevronRight className="w-4 h-4 text-gray-500 mt-1 mr-2 flex-shrink-0" />
            <span className="text-gray-700">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
  <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-green-50">
    {/* Header */}
            <div
          className="bg-cover bg-center text-white py-16"
        //   style={{
        //     backgroundImage: "url('/src/assets/healthcare.jpg')"
        //   }}
        style={{
          backgroundImage: `url(${healthcareImg})`
        }}
        >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center">
          {/* Removed the heading here */}
          <p className="text-xl mb-12 text-teal-100">
            Comprehensive health information at your fingertips
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for any disease (e.g., Diabetes, Hypertension, Asthma)"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && searchTerm.trim()) {
                    handleSearch(searchTerm.trim());
                  }
                }}
                className="w-full pl-12 pr-4 py-4 text-lg text-gray-800 bg-white rounded-xl border-0 shadow-lg focus:outline-none focus:ring-4 focus:ring-white/30"
              />
            </div>

            {/* Search Suggestions */}
            {showSuggestions && searchTerm && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border z-10">
                {getSuggestions().map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => handleSearch(suggestion)}
                    className="w-full text-left px-4 py-3 hover:bg-teal-50 first:rounded-t-xl last:rounded-b-xl transition-colors duration-200 text-gray-700 capitalize"
                  >
                    <Search className="inline w-4 h-4 mr-2 text-gray-400" />
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {!selectedDisease ? (
          /* Initial State - Suggestions */
          <div>
            {/* Popular Diseases */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <TrendingUp className="w-6 h-6 text-teal-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-800">Popular Searches</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {popularDiseases.map((disease) => (
                  <button
                    key={disease}
                    onClick={() => handleSearch(disease)}
                    className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center border border-gray-100 hover:border-teal-200"
                  >
                    <div className="text-teal-600 font-semibold capitalize">{disease}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div>
                <div className="flex items-center mb-6">
                  <History className="w-6 h-6 text-gray-600 mr-3" />
                  <h2 className="text-2xl font-bold text-gray-800">Recent Searches</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recentSearches.map((disease, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(disease)}
                      className="bg-gradient-to-r from-teal-500 to-green-500 text-white p-4 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center capitalize"
                    >
                      {disease}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Welcome Message */}
            <div className="text-center py-16">
              <Heart className="w-16 h-16 text-teal-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Your Health Knowledge Hub
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Search for any disease to get comprehensive information about symptoms, causes, prevention, and treatment options.
              </p>
            </div>
          </div>
        ) : (
          /* Disease Details */
          <div>
            {/* Back to Search */}
            <button
              onClick={() => setSelectedDisease(null)}
              className="mb-8 flex items-center text-teal-600 hover:text-teal-700 transition-colors duration-200"
            >
              <ChevronRight className="w-5 h-5 rotate-180 mr-2" />
              Back to Search
            </button>

            {/* Disease Header */}
            <div className="bg-gradient-to-r from-teal-500 to-green-500 text-white rounded-2xl p-8 mb-8 shadow-xl">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{selectedDisease.name}</h1>
              <p className="text-xl text-teal-100">{selectedDisease.description}</p>
            </div>

            {/* Disease Information Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <InfoSection
                icon={AlertCircle}
                title="Symptoms"
                items={selectedDisease.symptoms}
                bgColor="bg-red-50"
                iconColor="bg-red-500"
              />
              
              <InfoSection
                icon={Search}
                title="Causes"
                items={selectedDisease.causes}
                bgColor="bg-orange-50"
                iconColor="bg-orange-500"
              />
              
              <InfoSection
                icon={Shield}
                title="Prevention"
                items={selectedDisease.prevention}
                bgColor="bg-green-50"
                iconColor="bg-green-500"
              />
              
              <InfoSection
                icon={Stethoscope}
                title="Treatment Options"
                items={selectedDisease.treatment}
                bgColor="bg-blue-50"
                iconColor="bg-blue-500"
              />
            </div>

            {/* When to See Doctor */}
            <div className="mt-8 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-2xl p-8 shadow-xl">
              <div className="flex items-center mb-4">
                <div className="bg-white/20 p-3 rounded-lg mr-4">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold">When to See a Doctor</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedDisease.whenToSeeDr.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <ChevronRight className="w-4 h-4 mt-1 mr-2 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <div className="flex items-start">
                <AlertCircle className="w-6 h-6 text-yellow-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-yellow-800 mb-2">Medical Disclaimer</h4>
                  <p className="text-yellow-700">
                    This information is for educational purposes only and should not replace professional medical advice. 
                    Always consult with qualified healthcare professionals for diagnosis and treatment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseaseInfo;