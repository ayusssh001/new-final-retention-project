import React, { useState, useEffect } from 'react';
import { Card } from '../ui';
import api from '../../services/api';

const RetentionDashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/retention-actions/metrics');
      setMetrics(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch retention metrics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Loading retention metrics...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-red-600">{error}</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Retention Workflow Dashboard</h1>
      
      {/* Overall Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="p-4">
            <p className="text-gray-600 text-sm font-medium">Total Actions Executed</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{metrics?.totalActionsExecuted || 0}</p>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <p className="text-gray-600 text-sm font-medium">Successful Retentions</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{metrics?.successfulRetentions || 0}</p>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <p className="text-gray-600 text-sm font-medium">Failed Retentions</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{metrics?.failedRetentions || 0}</p>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <p className="text-gray-600 text-sm font-medium">Success Rate</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">
              {((metrics?.retentionSuccessRate || 0) * 100).toFixed(1)}%
            </p>
          </div>
        </Card>
      </div>

      {/* Workflow Steps */}
      <Card>
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Workflow Progress</h2>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Step 1: Initial Offer</span>
                <span className="text-sm font-bold text-gray-900">{metrics?.step1Count || 0}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: `${((metrics?.step1Count || 0) / (metrics?.totalActionsExecuted || 1)) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Step 2: Follow-up</span>
                <span className="text-sm font-bold text-gray-900">{metrics?.step2Count || 0}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-yellow-600 h-2 rounded-full" 
                  style={{ width: `${((metrics?.step2Count || 0) / (metrics?.totalActionsExecuted || 1)) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Step 3: Escalation</span>
                <span className="text-sm font-bold text-gray-900">{metrics?.step3Count || 0}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-600 h-2 rounded-full" 
                  style={{ width: `${((metrics?.step3Count || 0) / (metrics?.totalActionsExecuted || 1)) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Step 4: Mark Lost</span>
                <span className="text-sm font-bold text-gray-900">{metrics?.step4Count || 0}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-red-600 h-2 rounded-full" 
                  style={{ width: `${((metrics?.step4Count || 0) / (metrics?.totalActionsExecuted || 1)) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Workflow Description */}
      <Card>
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">4-Step Retention Workflow</h2>
          
          <div className="space-y-4">
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="font-bold text-gray-900">Step 1: Initial Offer (Day 0)</h3>
              <p className="text-sm text-gray-600">Send targeted discount offer based on churn risk score (10-25%)</p>
            </div>

            <div className="border-l-4 border-yellow-600 pl-4">
              <h3 className="font-bold text-gray-900">Step 2: Follow-up (Day 3)</h3>
              <p className="text-sm text-gray-600">Send reminder notification if customer hasn't responded</p>
            </div>

            <div className="border-l-4 border-orange-600 pl-4">
              <h3 className="font-bold text-gray-900">Step 3: Escalation (Day 7)</h3>
              <p className="text-sm text-gray-600">Trigger manual support team intervention and personal outreach</p>
            </div>

            <div className="border-l-4 border-red-600 pl-4">
              <h3 className="font-bold text-gray-900">Step 4: Mark Lost (Day 14)</h3>
              <p className="text-sm text-gray-600">Record final outcome and analyze retention effectiveness</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default RetentionDashboard;
