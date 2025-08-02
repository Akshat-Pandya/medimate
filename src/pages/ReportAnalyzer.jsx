// import React from "react";

// const ReportAnalyzer = () => {
//   return (
//     <div className="p-5">
//       <h1 className="text-2xl font-bold">ReportAnalyzer</h1>
//     </div>
//   );
// };

// export default ReportAnalyzer;

import React, { useState, useRef } from 'react';
import { 
  Upload, 
  FileText, 
  Camera, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Calendar,
  Download,
  Trash2,
  Activity,
  Heart,
  Droplets,
  Zap
} from 'lucide-react';

const ReportAnalyzer = () => {
  const [dragActive, setDragActive] = useState(false);
  const [currentReport, setCurrentReport] = useState(null);
  const [activeTab, setActiveTab] = useState('upload');
  const fileInputRef = useRef(null);

  // Sample current report data (after upload simulation)
  const sampleReportData = {
    reportType: 'Complete Blood Count & Lipid Profile',
    date: '2024-07-28',
    parameters: [
      {
        name: 'Blood Glucose (Fasting)',
        value: 126,
        unit: 'mg/dL',
        normalRange: '70-100',
        status: 'high',
        risk: 'Prediabetic'
      },
      {
        name: 'Total Cholesterol',
        value: 240,
        unit: 'mg/dL',
        normalRange: '<200',
        status: 'high',
        risk: 'High Cholesterol'
      },
      {
        name: 'Blood Pressure (Systolic)',
        value: 145,
        unit: 'mmHg',
        normalRange: '<120',
        status: 'high',
        risk: 'Hypertension'
      },
      {
        name: 'Hemoglobin',
        value: 13.2,
        unit: 'g/dL',
        normalRange: '12-15',
        status: 'normal',
        risk: null
      },
      {
        name: 'HDL Cholesterol',
        value: 45,
        unit: 'mg/dL',
        normalRange: '>40',
        status: 'normal',
        risk: null
      },
      {
        name: 'LDL Cholesterol',
        value: 165,
        unit: 'mg/dL',
        normalRange: '<100',
        status: 'high',
        risk: 'Cardiovascular Risk'
      }
    ]
  };

  // Sample report history
  const reportHistory = [
    {
      id: 1,
      name: 'Blood Test Report',
      date: '2024-07-28',
      type: 'Blood Test',
      status: 'high',
      summary: '3 abnormal values detected',
      risks: ['Prediabetic', 'High Cholesterol']
    },
    {
      id: 2,
      name: 'Lipid Profile',
      date: '2024-06-15',
      type: 'Blood Test',
      status: 'medium',
      summary: '1 abnormal value',
      risks: ['Borderline Cholesterol']
    },
    {
      id: 3,
      name: 'Complete Health Checkup',
      date: '2024-05-02',
      type: 'Comprehensive',
      status: 'normal',
      summary: 'All values normal',
      risks: []
    }
  ];

  const recommendations = [
    {
      category: 'Diet',
      icon: Heart,
      color: 'text-green-600',
      suggestions: [
        'Reduce refined sugar and carbohydrate intake',
        'Include more fiber-rich foods like oats and vegetables',
        'Limit saturated fats and processed foods',
        'Increase omega-3 rich foods like walnuts and flaxseeds'
      ]
    },
    {
      category: 'Exercise',
      icon: Activity,
      color: 'text-blue-600',
      suggestions: [
        'Aim for 150 minutes of moderate exercise weekly',
        'Include both cardio and strength training',
        'Take a 10-minute walk after meals',
        'Consider yoga or meditation for stress management'
      ]
    },
    {
      category: 'Medical',
      icon: AlertTriangle,
      color: 'text-red-600',
      suggestions: [
        'Consult an endocrinologist for diabetes management',
        'Schedule a cardiology consultation for heart health',
        'Consider medication review with your physician',
        'Monitor blood glucose levels regularly'
      ]
    }
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileUpload = (file) => {
    // Simulate file processing
    console.log('Uploading file:', file.name);
    setCurrentReport(sampleReportData);
    setActiveTab('analysis');
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'low': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'normal': return 'text-green-600 bg-green-50 border-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'high': return <TrendingUp className="w-4 h-4" />;
      case 'low': return <TrendingDown className="w-4 h-4" />;
      case 'normal': return <CheckCircle className="w-4 h-4" />;
      case 'medium': return <AlertTriangle className="w-4 h-4" />;
      default: return <XCircle className="w-4 h-4" />;
    }
  };

  const renderUploadSection = () => (
    <div className="max-w-2xl mx-auto">
      <div
        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
          dragActive 
            ? 'border-teal-500 bg-teal-50' 
            : 'border-gray-300 hover:border-teal-400 hover:bg-gray-50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="mb-6">
          <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-teal-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Upload Your Health Report</h3>
          <p className="text-gray-600">Drag and drop your report here, or click to select</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleFileSelect}
            className="bg-teal-500 text-white px-8 py-3 rounded-lg hover:bg-teal-600 transition-all shadow-lg hover:shadow-xl"
          >
            Select File
          </button>
          
          <div className="flex justify-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              PDF
            </span>
            <span className="flex items-center gap-1">
              <Camera className="w-4 h-4" />
              Image
            </span>
            <span>CSV</span>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept=".pdf,.jpg,.jpeg,.png,.csv"
          onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0])}
        />
      </div>

      {/* Quick Demo Button */}
      <div className="mt-8 text-center">
        <button
          onClick={() => {
            setCurrentReport(sampleReportData);
            setActiveTab('analysis');
          }}
          className="text-teal-600 hover:text-teal-800 font-medium flex items-center gap-2 mx-auto"
        >
          <Eye className="w-4 h-4" />
          View Sample Analysis
        </button>
      </div>
    </div>
  );

  const renderAnalysis = () => (
    <div className="space-y-8">
      {/* Report Header */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{currentReport.reportType}</h3>
            <p className="text-gray-600 flex items-center gap-2 mt-1">
              <Calendar className="w-4 h-4" />
              Report Date: {new Date(currentReport.date).toLocaleDateString()}
            </p>
          </div>
          <button className="text-gray-600 hover:text-gray-800">
            <Download className="w-5 h-5" />
          </button>
        </div>

        {/* Overall Status */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span className="font-semibold text-red-800">Attention Required</span>
          </div>
          <p className="text-red-700 text-sm">
            Your report shows 4 parameters outside normal range. Please review the recommendations below.
          </p>
        </div>
      </div>

      {/* Parameters Analysis */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h4 className="text-lg font-bold text-gray-900 mb-4">Parameter Analysis</h4>
        <div className="space-y-4">
          {currentReport.parameters.map((param, index) => (
            <div key={index} className={`border rounded-lg p-4 ${getStatusColor(param.status)}`}>
              <div className="flex justify-between items-center mb-2">
                <h5 className="font-semibold text-gray-900">{param.name}</h5>
                <div className="flex items-center gap-2">
                  {getStatusIcon(param.status)}
                  <span className="font-bold">{param.value} {param.unit}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Normal Range: {param.normalRange} {param.unit}</span>
                {param.risk && (
                  <span className={`px-2 py-1 rounded-full font-medium ${
                    param.status === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {param.risk}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h4 className="text-lg font-bold text-gray-900 mb-4">Personalized Recommendations</h4>
        <div className="space-y-6">
          {recommendations.map((rec, index) => {
            const Icon = rec.icon;
            return (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h5 className={`font-semibold mb-3 flex items-center gap-2 ${rec.color}`}>
                  <Icon className="w-5 h-5" />
                  {rec.category} Recommendations
                </h5>
                <ul className="space-y-2">
                  {rec.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-900">Report History</h3>
        <span className="text-sm text-gray-600">{reportHistory.length} reports</span>
      </div>
      
      {reportHistory.map((report) => (
        <div key={report.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h4 className="font-semibold text-gray-900">{report.name}</h4>
                <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(report.status)}`}>
                  {report.status === 'normal' ? 'Normal' : report.status === 'high' ? 'High Risk' : 'Medium Risk'}
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(report.date).toLocaleDateString()}
                </span>
                <span>{report.type}</span>
              </div>

              <p className="text-sm text-gray-700 mb-2">{report.summary}</p>
              
              {report.risks.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {report.risks.map((risk, index) => (
                    <span key={index} className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">
                      {risk}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2 ml-4">
              <button
                onClick={() => {
                  setCurrentReport(sampleReportData);
                  setActiveTab('analysis');
                }}
                className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                title="View Report"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors" title="Download">
                <Download className="w-4 h-4" />
              </button>
              <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Report Analyzer</h1>
              <p className="text-sm text-gray-600">Upload and analyze your health reports with AI insights</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('upload')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-all ${
                activeTab === 'upload'
                  ? 'text-teal-600 border-b-2 border-teal-600 bg-teal-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Upload className="w-5 h-5 mx-auto mb-1" />
              Upload Report
            </button>
            <button
              onClick={() => setActiveTab('analysis')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-all ${
                activeTab === 'analysis'
                  ? 'text-teal-600 border-b-2 border-teal-600 bg-teal-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
              disabled={!currentReport}
            >
              <Activity className="w-5 h-5 mx-auto mb-1" />
              Analysis
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-all ${
                activeTab === 'history'
                  ? 'text-teal-600 border-b-2 border-teal-600 bg-teal-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Calendar className="w-5 h-5 mx-auto mb-1" />
              History
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'upload' && renderUploadSection()}
            {activeTab === 'analysis' && currentReport && renderAnalysis()}
            {activeTab === 'history' && renderHistory()}
            
            {activeTab === 'analysis' && !currentReport && (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Report Available</h3>
                <p className="text-gray-600 mb-4">Upload a report to view analysis</p>
                <button
                  onClick={() => setActiveTab('upload')}
                  className="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition-all"
                >
                  Upload Report
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Health Insights Panel */}
        {activeTab === 'analysis' && currentReport && (
          <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Key Health Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Droplets className="w-4 h-4" />
                  <span className="font-medium">Blood Sugar</span>
                </div>
                <p className="text-sm opacity-90">Elevated fasting glucose indicates prediabetes. Consider dietary changes.</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-4 h-4" />
                  <span className="font-medium">Cholesterol</span>
                </div>
                <p className="text-sm opacity-90">High total cholesterol increases cardiovascular risk. Exercise recommended.</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4" />
                  <span className="font-medium">Blood Pressure</span>
                </div>
                <p className="text-sm opacity-90">Elevated BP detected. Monitor regularly and consult your doctor.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportAnalyzer;

//  APIs Required:
// POST /api/report/upload → Upload and analyze file

// GET /api/report/history → Fetch past reports

// GET /api/report/:id → View detailed analysis of one report