// import React from "react";

// const SymptomPredict = () => {
//   return (
//     <div className="p-5">
//       <h1 className="text-2xl font-bold">SymptomPredict</h1>
//     </div>
//   );
// };

// export default SymptomPredict;
import React, { useState, useEffect } from "react";
import { Search, ChevronDown, X, Brain, AlertTriangle, CheckCircle, TrendingUp, User, Calendar, Activity, Loader, ArrowRight, Info, Heart, Shield } from "lucide-react";

const SymptomPredict = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [symptomSearch, setSymptomSearch] = useState("");
  const [showSymptomDropdown, setShowSymptomDropdown] = useState(false);
  const [userDetails, setUserDetails] = useState({
    age: "",
    gender: "",
    lifestyle: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [predictions, setPredictions] = useState(null);
  const [showUserDetailsForm, setShowUserDetailsForm] = useState(false);

  // Comprehensive symptom database
  const availableSymptoms = [
    "Fever", "Headache", "Cough", "Fatigue", "Nausea", "Vomiting", "Diarrhea", 
    "Abdominal pain", "Chest pain", "Shortness of breath", "Dizziness", "Muscle aches",
    "Joint pain", "Sore throat", "Runny nose", "Congestion", "Loss of appetite",
    "Weight loss", "Weight gain", "Excessive thirst", "Frequent urination", "Blurred vision",
    "Skin rash", "Itching", "Swelling", "Back pain", "Neck pain", "Insomnia",
    "Anxiety", "Depression", "Memory problems", "Confusion", "Numbness", "Tingling",
    "High blood pressure", "Palpitations", "Irregular heartbeat", "Sweating",
    "Chills", "Night sweats", "Hair loss", "Dry mouth", "Difficulty swallowing",
    "Hoarseness", "Ear pain", "Hearing loss", "Eye pain", "Double vision",
    "Sensitivity to light", "Leg cramps", "Restless legs", "Tremors", "Seizures"
  ];

  // Mock prediction logic (in real app, this would call your backend API)
  const mockPredictDisease = (symptoms, userInfo) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const predictions = [];
        
        // Simple rule-based mock predictions
        if (symptoms.includes("Fever") && symptoms.includes("Cough") && symptoms.includes("Fatigue")) {
          predictions.push({
            disease: "Common Cold/Flu",
            confidence: 85,
            matchedSymptoms: ["Fever", "Cough", "Fatigue"],
            description: "Viral respiratory infection",
            severity: "mild"
          });
        }
        
        if (symptoms.includes("Chest pain") && symptoms.includes("Shortness of breath")) {
          predictions.push({
            disease: "Cardiovascular Issue",
            confidence: 75,
            matchedSymptoms: ["Chest pain", "Shortness of breath"],
            description: "Possible heart or lung condition",
            severity: "high"
          });
        }
        
        if (symptoms.includes("Excessive thirst") && symptoms.includes("Frequent urination") && symptoms.includes("Blurred vision")) {
          predictions.push({
            disease: "Diabetes Mellitus",
            confidence: 90,
            matchedSymptoms: ["Excessive thirst", "Frequent urination", "Blurred vision"],
            description: "Blood sugar regulation disorder",
            severity: "moderate"
          });
        }
        
        if (symptoms.includes("Headache") && symptoms.includes("Dizziness") && symptoms.includes("High blood pressure")) {
          predictions.push({
            disease: "Hypertension",
            confidence: 80,
            matchedSymptoms: ["Headache", "Dizziness", "High blood pressure"],
            description: "High blood pressure condition",
            severity: "moderate"
          });
        }
        
        if (symptoms.includes("Joint pain") && symptoms.includes("Muscle aches") && symptoms.includes("Fatigue")) {
          predictions.push({
            disease: "Arthritis/Rheumatic Condition",
            confidence: 70,
            matchedSymptoms: ["Joint pain", "Muscle aches", "Fatigue"],
            description: "Inflammatory joint condition",
            severity: "mild"
          });
        }
        
        // If no specific patterns matched, provide general advice
        if (predictions.length === 0) {
          predictions.push({
            disease: "No specific condition identified",
            confidence: 0,
            matchedSymptoms: symptoms,
            description: "Symptoms may be related to general health concerns",
            severity: "unknown"
          });
        }
        
        resolve(predictions);
      }, 2000);
    });
  };

  const filteredSymptoms = availableSymptoms.filter(symptom =>
    symptom.toLowerCase().includes(symptomSearch.toLowerCase()) &&
    !selectedSymptoms.includes(symptom)
  );

  const addSymptom = (symptom) => {
    setSelectedSymptoms([...selectedSymptoms, symptom]);
    setSymptomSearch("");
    setShowSymptomDropdown(false);
  };

  const removeSymptom = (symptom) => {
    setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
  };

  const handlePredict = async () => {
    if (selectedSymptoms.length === 0) {
      alert("Please select at least one symptom");
      return;
    }
    
    setIsLoading(true);
    try {
      const results = await mockPredictDisease(selectedSymptoms, userDetails);
      setPredictions(results);
    } catch (error) {
      console.error("Prediction failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "high": return "text-red-600 bg-red-100";
      case "moderate": return "text-orange-600 bg-orange-100";
      case "mild": return "text-green-600 bg-green-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case "high": return AlertTriangle;
      case "moderate": return TrendingUp;
      case "mild": return CheckCircle;
      default: return Info;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-500 to-green-500 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/10 p-3 rounded-xl">
                <Brain className="w-8 h-6 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3 flex items-center justify-center gap-2">
              Disease Prediction 
              <Brain className="w-8 h-8 text-white" />
            </h1>
            
            <p className="text-lg text-teal-100 max-w-2xl mx-auto">
              Get AI-powered predictions of possible health conditions ... 
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {!predictions ? (
          /* Input Section */
          <div className="space-y-8">
            {/* Symptoms Selection */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Search className="w-6 h-6 text-teal-600 mr-3" />
                Select Your Symptoms
              </h2>
              
              {/* Symptom Search */}
              <div className="relative mb-6">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search symptoms (e.g., fever, headache, cough...)"
                    value={symptomSearch}
                    onChange={(e) => {
                      setSymptomSearch(e.target.value);
                      setShowSymptomDropdown(true);
                    }}
                    onFocus={() => setShowSymptomDropdown(true)}
                    className="w-full pl-12 pr-12 py-4 text-lg border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>
                
                {/* Dropdown */}
                {showSymptomDropdown && symptomSearch && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border z-10 max-h-60 overflow-y-auto">
                    {filteredSymptoms.slice(0, 8).map((symptom) => (
                      <button
                        key={symptom}
                        onClick={() => addSymptom(symptom)}
                        className="w-full text-left px-4 py-3 hover:bg-teal-50 first:rounded-t-xl last:rounded-b-xl transition-colors duration-200 text-gray-700"
                      >
                        {symptom}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Selected Symptoms */}
              {selectedSymptoms.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Selected Symptoms:</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedSymptoms.map((symptom) => (
                      <div
                        key={symptom}
                        className="bg-teal-100 text-teal-800 px-4 py-2 rounded-full flex items-center space-x-2"
                      >
                        <span>{symptom}</span>
                        <button
                          onClick={() => removeSymptom(symptom)}
                          className="text-teal-600 hover:text-teal-800"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Optional User Details */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                  <User className="w-6 h-6 text-teal-600 mr-3" />
                  Additional Details
                </h2>
                <button
                  onClick={() => setShowUserDetailsForm(!showUserDetailsForm)}
                  className="text-teal-600 hover:text-teal-700 transition-colors duration-200"
                >
                  {showUserDetailsForm ? "Hide" : "Show"} Optional Details
                </button>
              </div>
              
              {showUserDetailsForm && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Age
                    </label>
                    <input
                      type="number"
                      placeholder="Enter age"
                      value={userDetails.age}
                      onChange={(e) => setUserDetails({...userDetails, age: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Gender
                    </label>
                    <select
                      value={userDetails.gender}
                      onChange={(e) => setUserDetails({...userDetails, gender: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Activity className="w-4 h-4 inline mr-2" />
                      Lifestyle
                    </label>
                    <select
                      value={userDetails.lifestyle}
                      onChange={(e) => setUserDetails({...userDetails, lifestyle: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="">Select lifestyle</option>
                      <option value="sedentary">Sedentary</option>
                      <option value="active">Active</option>
                      <option value="very-active">Very Active</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Predict Button */}
            <div className="text-center">
              <button
                onClick={handlePredict}
                disabled={selectedSymptoms.length === 0 || isLoading}
                className="bg-gradient-to-r from-teal-500 to-green-500 text-white px-12 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <Loader className="w-5 h-5 animate-spin mr-2" />
                    Analyzing Symptoms...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Brain className="w-5 h-5 mr-2" />
                    Predict Disease
                  </div>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Results Section */
          <div className="space-y-8">
            {/* Back Button */}
            <button
              onClick={() => {
                setPredictions(null);
                setSelectedSymptoms([]);
                setUserDetails({age: "", gender: "", lifestyle: ""});
              }}
              className="flex items-center text-teal-600 hover:text-teal-700 transition-colors duration-200 mb-6"
            >
              <ArrowRight className="w-5 h-5 rotate-180 mr-2" />
              New Prediction
            </button>

            {/* Results Header */}
            <div className="bg-gradient-to-r from-teal-500 to-green-500 text-white rounded-2xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold mb-4">Prediction Results</h2>
              <p className="text-teal-100">
                Based on your symptoms: {selectedSymptoms.join(", ")}
              </p>
            </div>

            {/* Predictions List */}
            <div className="space-y-6">
              {predictions.map((prediction, index) => {
                const SeverityIcon = getSeverityIcon(prediction.severity);
                return (
                  <div key={index} className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h3 className="text-2xl font-bold text-gray-800 mr-4">
                            {prediction.disease}
                          </h3>
                          {prediction.confidence > 0 && (
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(prediction.severity)}`}>
                              <SeverityIcon className="w-4 h-4 inline mr-1" />
                              {prediction.confidence}% Confidence
                            </div>
                          )}
                        </div>
                        <p className="text-gray-600 mb-4">{prediction.description}</p>
                        
                        {prediction.matchedSymptoms.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-gray-700 mb-2">Matched Symptoms:</h4>
                            <div className="flex flex-wrap gap-2">
                              {prediction.matchedSymptoms.map((symptom) => (
                                <span
                                  key={symptom}
                                  className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                                >
                                  <CheckCircle className="w-3 h-3 inline mr-1" />
                                  {symptom}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {prediction.confidence > 0 && (
                      <button className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors duration-200 flex items-center">
                        <Info className="w-4 h-4 mr-2" />
                        View Detailed Information
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Health Tips */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
              <div className="flex items-center mb-4">
                <div className="bg-blue-500 p-3 rounded-lg mr-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Health Recommendations</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-700">General Tips:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center">
                      <Shield className="w-4 h-4 text-green-500 mr-2" />
                      Stay hydrated and get adequate rest
                    </li>
                    <li className="flex items-center">
                      <Shield className="w-4 h-4 text-green-500 mr-2" />
                      Monitor your symptoms regularly
                    </li>
                    <li className="flex items-center">
                      <Shield className="w-4 h-4 text-green-500 mr-2" />
                      Maintain a healthy diet and exercise
                    </li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-700">When to Seek Help:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center">
                      <AlertTriangle className="w-4 h-4 text-red-500 mr-2" />
                      Symptoms worsen or persist
                    </li>
                    <li className="flex items-center">
                      <AlertTriangle className="w-4 h-4 text-red-500 mr-2" />
                      New concerning symptoms appear
                    </li>
                    <li className="flex items-center">
                      <AlertTriangle className="w-4 h-4 text-red-500 mr-2" />
                      Any emergency symptoms occur
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <div className="flex items-start">
                <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-yellow-800 mb-2">Important Disclaimer</h4>
                  <p className="text-yellow-700">
                    This prediction tool is for informational purposes only and should not replace professional medical advice. 
                    Always consult with qualified healthcare professionals for accurate diagnosis and treatment.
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

export default SymptomPredict;


// 🔗 APIs Needed
// GET /api/symptoms

// Fetch the list of all symptoms for dropdown

// POST /api/predict

// Body: { symptoms: [...], age, gender, lifestyle }

// Response:
// {
//   "predictions": [
//     { "disease": "Diabetes", "confidence": 0.91 },
//     { "disease": "Hypertension", "confidence": 0.74 }
//   ]
// }
// (Optional): GET /api/disease/:name

// For “Learn More” button → fetch info