// import React from "react";

// const RiskAssessment = () => {
//   return (
//     <div className="p-5">
//       <h1 className="text-2xl font-bold">RiskAssessment</h1>
//     </div>
//   );
// };

// export default RiskAssessment;

import React from 'react';
import { Shield, AlertTriangle, User, Activity, FileText, TrendingUp, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const RiskAssessment = () => {
  // Sample data for the trend chart
  const trendData = [
    { month: 'Jan', risk: 65 },
    { month: 'Feb', risk: 72 },
    { month: 'Mar', risk: 68 },
    { month: 'Apr', risk: 75 },
    { month: 'May', risk: 78 },
    { month: 'Jun', risk: 74 }
  ];

  // Risk level configuration
  const getRiskConfig = (score) => {
    if (score >= 80) return { level: 'High', color: 'text-red-500', bgColor: 'bg-red-100', icon: XCircle };
    if (score >= 60) return { level: 'Medium', color: 'text-yellow-500', bgColor: 'bg-yellow-100', icon: AlertCircle };
    return { level: 'Low', color: 'text-green-500', bgColor: 'bg-green-100', icon: CheckCircle };
  };

  const overallScore = 74;
  const riskConfig = getRiskConfig(overallScore);

  // Circular progress component
  const CircularProgress = ({ percentage, size = 120 }) => {
    const radius = (size - 8) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative flex items-center justify-center">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="transparent"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#10b981"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-2xl font-bold text-gray-800">{percentage}%</span>
          <span className="text-sm text-gray-600">Risk Score</span>
        </div>
      </div>
    );
  };

  const RiskCard = ({ title, score, icon: Icon, description }) => {
    const config = getRiskConfig(score);
    const CardIcon = config.icon;
    
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <Icon className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-gray-800">{title}</h3>
          </div>
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${config.bgColor}`}>
            <CardIcon className={`w-4 h-4 ${config.color}`} />
            <span className={`text-xs font-medium ${config.color}`}>{config.level}</span>
          </div>
        </div>
        <div className="mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-bold text-gray-800">{score}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${score}%` }}
            ></div>
          </div>
        </div>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    );
  };

  const RecommendationCard = ({ icon: Icon, title, description, priority }) => {
    const priorityColors = {
      High: 'bg-red-100 text-red-800',
      Medium: 'bg-yellow-100 text-yellow-800',
      Low: 'bg-green-100 text-green-800'
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-start space-x-4">
          <div className="p-2 bg-emerald-100 rounded-lg flex-shrink-0">
            <Icon className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-gray-800">{title}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[priority]}`}>
                {priority}
              </span>
            </div>
            <p className="text-gray-600 text-sm">{description}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-12">
  <div className="max-w-6xl mx-auto px-6">
    <div className="text-center">
      <div className="flex justify-center mb-4">
        <div className="bg-white/20 p-3 rounded-xl">
          <Shield className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="flex items-center justify-center gap-2">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">
          Risk Assessment
        </h1>
        <div className="bg-white/20 p-2 rounded-xl relative top-[-5px]">
          <Shield className="w-7 h-7 text-white" />
        </div>
      </div>

      <p className="text-lg text-emerald-100 max-w-2xl mx-auto">
        Auto-analyzed health risk evaluation based on your data
      </p>
    </div>
  </div>
</div>

    

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="flex flex-col lg:flex-row items-center space-y-6 lg:space-y-0 lg:space-x-8">
              <CircularProgress percentage={overallScore} />
              <div className="text-center lg:text-left">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Overall Health Risk</h2>
                <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${riskConfig.bgColor} mb-3`}>
                  <riskConfig.icon className={`w-5 h-5 ${riskConfig.color}`} />
                  <span className={`font-semibold ${riskConfig.color}`}>{riskConfig.level} Risk</span>
                </div>
                <p className="text-gray-600 max-w-md">
                  Your current health risk score is {overallScore}%. This indicates a {riskConfig.level.toLowerCase()} risk level based on your profile, symptoms, and health reports.
                </p>
              </div>
            </div>
            <div className="mt-6 lg:mt-0">
              <div className="text-center p-4 bg-emerald-50 rounded-xl">
                <div className="text-sm text-emerald-600 font-medium">Last Updated</div>
                <div className="text-emerald-800 font-semibold">Today, 2:30 PM</div>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Breakdown Section */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Risk Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <RiskCard
              title="Profile Data"
              score={68}
              icon={User}
              description="Based on age, weight, lifestyle factors, and medical history"
            />
            <RiskCard
              title="Symptom Trends"
              score={82}
              icon={Activity}
              description="Analysis of reported symptoms and their frequency patterns"
            />
            <RiskCard
              title="Report Analysis"
              score={71}
              icon={FileText}
              description="Medical reports and test results evaluation"
            />
          </div>
        </div>

        {/* Trend Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
            <h3 className="text-xl font-bold text-gray-800">Risk Trend Over Time</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="month" 
                  stroke="#6b7280"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#6b7280"
                  fontSize={12}
                  domain={[0, 100]}
                />
                <Line 
                  type="monotone" 
                  dataKey="risk" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recommendations Section */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-6">Personalized Recommendations</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecommendationCard
              icon={Activity}
              title="Monitor Blood Pressure"
              description="Your symptom trends suggest elevated blood pressure. Consider daily monitoring and consult your doctor."
              priority="High"
            />
            <RecommendationCard
              icon={User}
              title="Reduce Sugar Intake"
              description="Based on your profile data, reducing sugar consumption could improve your overall health score."
              priority="Medium"
            />
            <RecommendationCard
              icon={FileText}
              title="Regular Sleep Schedule"
              description="Maintain consistent sleep patterns to improve your health metrics and reduce risk factors."
              priority="Medium"
            />
            <RecommendationCard
              icon={Activity}
              title="Increase Physical Activity"
              description="Adding 30 minutes of moderate exercise daily could significantly improve your risk profile."
              priority="Low"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="border border-emerald-600 text-emerald-600 hover:bg-emerald-50 font-semibold py-3 px-6 rounded-xl transition-colors">
            Download Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default RiskAssessment;