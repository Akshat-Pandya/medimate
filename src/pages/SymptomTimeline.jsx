// import React from "react";

// const SymptomTimeline = () => {
//   return (
//     <div className="p-5">
//       <h1 className="text-2xl font-bold">SymptomTimeline</h1>
//     </div>
//   );
// };

// export default SymptomTimeline;

import React, { useState, useEffect } from "react";
import { Calendar, Clock, Plus, Filter, TrendingUp, AlertCircle, CheckCircle, Activity, Search, X, ChevronDown, BarChart3, LineChart } from "lucide-react";
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const SymptomTimeline = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [symptoms, setSymptoms] = useState([]);
  const [filteredSymptoms, setFilteredSymptoms] = useState([]);
  const [filters, setFilters] = useState({
    dateRange: "all",
    symptomType: "all",
    severity: "all"
  });
  const [newSymptom, setNewSymptom] = useState({
    name: "",
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    severity: 1,
    notes: ""
  });
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("timeline"); // timeline, chart

  // Available symptoms for dropdown
  const availableSymptoms = [
    "Headache", "Fever", "Cough", "Fatigue", "Nausea", "Dizziness", "Back Pain",
    "Joint Pain", "Chest Pain", "Shortness of Breath", "Insomnia", "Anxiety",
    "Stomach Pain", "Muscle Aches", "Sore Throat", "Runny Nose", "Skin Rash"
  ];

  // Mock data for demonstration
  useEffect(() => {
    const mockData = [
      {
        id: 1,
        name: "Headache",
        date: "2025-08-01",
        time: "14:30",
        severity: 3,
        notes: "Stress-related, after long work session"
      },
      {
        id: 2,
        name: "Fatigue",
        date: "2025-08-01",
        time: "16:00",
        severity: 2,
        notes: "Mild tiredness, probably due to poor sleep"
      },
      {
        id: 3,
        name: "Back Pain",
        date: "2025-07-31",
        time: "09:15",
        severity: 2,
        notes: "Lower back pain after gym session"
      },
      {
        id: 4,
        name: "Headache",
        date: "2025-07-30",
        time: "11:45",
        severity: 2,
        notes: "Tension headache"
      },
      {
        id: 5,
        name: "Anxiety",
        date: "2025-07-29",
        time: "20:30",
        severity: 3,
        notes: "Work presentation stress"
      }
    ];
    setSymptoms(mockData);
    setFilteredSymptoms(mockData);
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 1: return "bg-green-100 text-green-800 border-green-200";
      case 2: return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case 3: return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 1: return <CheckCircle className="w-4 h-4" />;
      case 2: return <AlertCircle className="w-4 h-4" />;
      case 3: return <AlertCircle className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getSeverityLabel = (severity) => {
    switch (severity) {
      case 1: return "Mild";
      case 2: return "Moderate";
      case 3: return "Severe";
      default: return "Unknown";
    }
  };

  const handleAddSymptom = () => {
    if (!newSymptom.name) return;
    
    const symptom = {
      id: Date.now(),
      ...newSymptom,
      severity: parseInt(newSymptom.severity)
    };
    
    const updatedSymptoms = [symptom, ...symptoms];
    setSymptoms(updatedSymptoms);
    applyFilters(updatedSymptoms);
    
    setNewSymptom({
      name: "",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      severity: 1,
      notes: ""
    });
    setShowAddForm(false);
  };

  const applyFilters = (symptomList = symptoms) => {
    let filtered = [...symptomList];
    
    // Date range filter
    if (filters.dateRange !== "all") {
      const today = new Date();
      const cutoffDate = new Date();
      
      switch (filters.dateRange) {
        case "week":
          cutoffDate.setDate(today.getDate() - 7);
          break;
        case "month":
          cutoffDate.setMonth(today.getMonth() - 1);
          break;
        case "3months":
          cutoffDate.setMonth(today.getMonth() - 3);
          break;
      }
      
      filtered = filtered.filter(symptom => new Date(symptom.date) >= cutoffDate);
    }
    
    // Symptom type filter
    if (filters.symptomType !== "all") {
      filtered = filtered.filter(symptom => symptom.name === filters.symptomType);
    }
    
    // Severity filter
    if (filters.severity !== "all") {
      filtered = filtered.filter(symptom => symptom.severity === parseInt(filters.severity));
    }
    
    setFilteredSymptoms(filtered);
  };

  useEffect(() => {
    applyFilters();
  }, [filters]);

  // Prepare chart data
  const getChartData = () => {
    const symptomCounts = {};
    const dailyData = {};
    
    filteredSymptoms.forEach(symptom => {
      // Count by symptom type
      symptomCounts[symptom.name] = (symptomCounts[symptom.name] || 0) + 1;
      
      // Count by date
      if (!dailyData[symptom.date]) {
        dailyData[symptom.date] = { date: symptom.date, count: 0, avgSeverity: 0, totalSeverity: 0 };
      }
      dailyData[symptom.date].count += 1;
      dailyData[symptom.date].totalSeverity += symptom.severity;
      dailyData[symptom.date].avgSeverity = (dailyData[symptom.date].totalSeverity / dailyData[symptom.date].count).toFixed(1);
    });
    
    const barData = Object.entries(symptomCounts).map(([name, count]) => ({ name, count }));
    const lineData = Object.values(dailyData).sort((a, b) => new Date(a.date) - new Date(b.date));
    
    return { barData, lineData };
  };

  const { barData, lineData } = getChartData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-500 to-green-500 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-3 rounded-xl">
                <Activity className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                Symptom Timeline
              </h1>
              <div className="bg-white/20 p-2 rounded-xl relative top-[-5px]">
                <Activity className="w-7 h-7 text-white" />
              </div>
            </div>


            <p className="text-lg text-teal-100 max-w-2xl mx-auto">
              Track your symptoms over time to identify patterns and triggers
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Action Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-teal-500 to-green-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Symptom
            </button>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="bg-white text-gray-700 px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors duration-200 flex items-center"
            >
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </button>
          </div>
          
          <div className="flex items-center space-x-2 bg-white rounded-xl border border-gray-300 p-1">
            <button
              onClick={() => setViewMode("timeline")}
              className={`px-4 py-2 rounded-lg transition-colors duration-200 flex items-center ${
                viewMode === "timeline" ? "bg-teal-500 text-white" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Clock className="w-4 h-4 mr-2" />
              Timeline
            </button>
            <button
              onClick={() => setViewMode("chart")}
              className={`px-4 py-2 rounded-lg transition-colors duration-200 flex items-center ${
                viewMode === "chart" ? "bg-teal-500 text-white" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Charts
            </button>
          </div>
        </div>

        {/* Add Symptom Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Add New Symptom</h3>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Symptom</label>
                  <select
                    value={newSymptom.name}
                    onChange={(e) => setNewSymptom({...newSymptom, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="">Select a symptom</option>
                    {availableSymptoms.map(symptom => (
                      <option key={symptom} value={symptom}>{symptom}</option>
                    ))}
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={newSymptom.date}
                      onChange={(e) => setNewSymptom({...newSymptom, date: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                    <input
                      type="time"
                      value={newSymptom.time}
                      onChange={(e) => setNewSymptom({...newSymptom, time: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Severity: {getSeverityLabel(newSymptom.severity)}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="3"
                    value={newSymptom.severity}
                    onChange={(e) => setNewSymptom({...newSymptom, severity: e.target.value})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Mild</span>
                    <span>Moderate</span>
                    <span>Severe</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
                  <textarea
                    value={newSymptom.notes}
                    onChange={(e) => setNewSymptom({...newSymptom, notes: e.target.value})}
                    placeholder="Any additional details..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    rows="3"
                  />
                </div>
              </div>
              
              <div className="flex space-x-4 mt-6">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSymptom}
                  disabled={!newSymptom.name}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-green-500 text-white rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add Symptom
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Filter Options</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
                <select
                  value={filters.dateRange}
                  onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="all">All Time</option>
                  <option value="week">Last Week</option>
                  <option value="month">Last Month</option>
                  <option value="3months">Last 3 Months</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Symptom Type</label>
                <select
                  value={filters.symptomType}
                  onChange={(e) => setFilters({...filters, symptomType: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="all">All Symptoms</option>
                  {availableSymptoms.map(symptom => (
                    <option key={symptom} value={symptom}>{symptom}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
                <select
                  value={filters.severity}
                  onChange={(e) => setFilters({...filters, severity: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="all">All Severities</option>
                  <option value="1">Mild</option>
                  <option value="2">Moderate</option>
                  <option value="3">Severe</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        {viewMode === "timeline" ? (
          /* Timeline View */
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Symptom History</h2>
              <span className="text-gray-500">{filteredSymptoms.length} entries</span>
            </div>
            
            {filteredSymptoms.length === 0 ? (
              <div className="text-center py-12">
                <Activity className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No symptoms recorded</h3>
                <p className="text-gray-500">Start tracking your symptoms to see patterns over time</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredSymptoms.map((symptom, index) => (
                  <div key={symptom.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex-shrink-0">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${getSeverityColor(symptom.severity)}`}>
                        {getSeverityIcon(symptom.severity)}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-semibold text-gray-800">{symptom.name}</h4>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(symptom.severity)}`}>
                          {getSeverityLabel(symptom.severity)}
                        </span>
                      </div>
                      
                      <div className="flex items-center text-gray-600 mb-2">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{new Date(symptom.date).toLocaleDateString()}</span>
                        <Clock className="w-4 h-4 ml-4 mr-2" />
                        <span>{symptom.time}</span>
                      </div>
                      
                      {symptom.notes && (
                        <p className="text-gray-700 text-sm">{symptom.notes}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Chart View */
          <div className="space-y-8">
            {/* Symptom Frequency Chart */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <BarChart3 className="w-6 h-6 text-teal-600 mr-3" />
                Symptom Frequency
              </h3>
              {barData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#14b8a6" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  No data available for chart
                </div>
              )}
            </div>

            {/* Severity Trend Chart */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <LineChart className="w-6 h-6 text-teal-600 mr-3" />
                Average Severity Over Time
              </h3>
              {lineData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsLineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[1, 3]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="avgSeverity" stroke="#14b8a6" strokeWidth={3} />
                  </RechartsLineChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  No data available for chart
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SymptomTimeline;
