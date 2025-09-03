'use client';

import { AlertTriangle, CheckCircle, Info, Lightbulb } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ContractAnalysisProps {
  result: {
    summary: {
      duration: string;
      rent: string;
      deposit: string;
      maintenance: string;
    };
    risks: Array<{
      clause: string;
      risk: string;
      explanation: string;
      severity: 'low' | 'medium' | 'high';
    }>;
    suggestions: Array<{
      category: string;
      suggestions: string[];
    }>;
    obligations: {
      tenant: string[];
      landlord: string[];
    };
  };
}

export default function ContractAnalysis({ result }: ContractAnalysisProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'medium':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'low':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      default:
        return <Info className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Lease Duration</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900">{result.summary.duration}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Monthly Rent</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900">{result.summary.rent}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Security Deposit</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900">{result.summary.deposit}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Maintenance</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900">{result.summary.maintenance}</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Analysis Tabs */}
      <Tabs defaultValue="risks" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="risks">Potential Risks</TabsTrigger>
          <TabsTrigger value="obligations">Your Obligations</TabsTrigger>
          <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
        </TabsList>

        <TabsContent value="risks" className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              <span>Risks & Concerns</span>
            </h3>
            <p className="text-gray-600">
              These are the potential issues we found in your contract. Pay special attention to high-risk items.
            </p>
          </div>

          <div className="space-y-4">
            {result.risks.map((risk, index) => (
              <Card key={index} className="border-l-4 border-l-red-200">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {getSeverityIcon(risk.severity)}
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center space-x-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getSeverityColor(risk.severity)}`}>
                          {risk.severity.toUpperCase()} RISK
                        </span>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Problematic Clause:</h4>
                        <p className="text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-l-red-300 italic">
                          &ldquo;{risk.clause}&rdquo;
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Why it&apos;s risky:</h4>
                        <p className="text-gray-700">{risk.explanation}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="obligations" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Tenant Obligations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Your Responsibilities</span>
                </CardTitle>
                <CardDescription>
                  What you need to do as a tenant
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {result.obligations.tenant.map((obligation, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{obligation}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Landlord Obligations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Landlord&apos;s Responsibilities</span>
                </CardTitle>
                <CardDescription>
                  What your landlord should provide
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {result.obligations.landlord.map((obligation, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{obligation}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="suggestions" className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
              <Lightbulb className="w-6 h-6 text-yellow-500" />
              <span>Practical Suggestions</span>
            </h3>
            <p className="text-gray-600">
              Here are some actionable steps you can take to protect yourself and improve your rental situation.
            </p>
          </div>

          <div className="space-y-6">
            {result.suggestions.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{category.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {category.suggestions.map((suggestion, suggestionIndex) => (
                      <li key={suggestionIndex} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Disclaimer */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start space-x-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-blue-900 mb-2">Important Disclaimer</h4>
              <p className="text-blue-800 text-sm">
                This analysis is provided for educational purposes only and should not be considered legal advice. 
                The AI analysis is based on general patterns and may not capture all legal nuances. 
                For specific legal questions or concerns about your rental agreement, please consult with a qualified 
                legal professional or tenant rights organization in your area.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
