import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, XCircle, FileText, DollarSign, TrendingUp, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
interface FormData {
  applicantName: string;
  loanAmount: string;
  creditScore: string;
  riskFactor: string;
  reviewerComments: string;
}
interface UiPathTaskData {
  data?: FormData;
  baseUrl?: string;
  orgName?: string;
  tenantName?: string;
  token?: string;
  newToken?: string;
}
// UiPath SDK mock for development - will be replaced by actual SDK in production
const mockUiPathSDK = {
  taskEvents: {
    getTaskDetailsFromActionCenter: (callback: (data: UiPathTaskData) => void) => {
      // Simulate receiving task data from Action Center
      setTimeout(() => {
        callback({
          data: {
            applicantName: 'John Smith',
            loanAmount: '250000',
            creditScore: '720',
            riskFactor: '',
            reviewerComments: ''
          }
        });
      }, 1000);
    },
    initializeInActionCenter: () => {
      console.log('Initialized in Action Center');
    },
    dataChanged: (data: FormData) => {
      console.log('Data changed:', data);
    },
    completeTask: (outcome: string, data: FormData) => {
      console.log('Task completed:', outcome, data);
      toast.success(`Loan application ${outcome.toLowerCase()}ed successfully!`);
    }
  },
  updateToken: (token: string) => {
    console.log('Token updated:', token);
  }
};
export function LoanReviewForm() {
  const [formData, setFormData] = useState<FormData>({
    applicantName: '',
    loanAmount: '',
    creditScore: '',
    riskFactor: '',
    reviewerComments: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  useEffect(() => {
    // Initialize UiPath Action Center integration
    mockUiPathSDK.taskEvents.getTaskDetailsFromActionCenter((data) => {
      console.log('Received data from Action Center:', data);
      if (data.data) {
        setFormData(data.data);
      }
      // Handle SDK initialization with runtime config
      if (data.baseUrl && data.orgName && data.tenantName && data.token) {
        console.log('Initializing SDK with runtime config');
        // initializeSdk would be called here in production
      }
      if (data.newToken) {
        mockUiPathSDK.updateToken(data.newToken);
      }
      setIsLoading(false);
    });
    mockUiPathSDK.taskEvents.initializeInActionCenter();
  }, []);
  const handleInputChange = useCallback((field: keyof FormData, value: string) => {
    const updatedData = {
      ...formData,
      [field]: value
    };
    setFormData(updatedData);
    mockUiPathSDK.taskEvents.dataChanged(updatedData);
  }, [formData]);
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent decimal point and 'e' from being entered in Risk Factor field
    if (e.currentTarget.name === 'riskFactor' && (e.key === '.' || e.key === 'e' || e.key === 'E')) {
      e.preventDefault();
    }
  }, []);
  const handleApprove = useCallback(async () => {
    if (!isFormValid) return;
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      mockUiPathSDK.taskEvents.completeTask('Approve', formData);
    } catch (error) {
      console.error('Error approving loan:', error);
      toast.error('Failed to approve loan application');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData]);
  const handleReject = useCallback(async () => {
    if (!isFormValid) return;
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      mockUiPathSDK.taskEvents.completeTask('Reject', formData);
    } catch (error) {
      console.error('Error rejecting loan:', error);
      toast.error('Failed to reject loan application');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData]);
  // Check if required fields are filled
  const isFormValid = formData.riskFactor !== '';
  const getRiskBadgeColor = (risk: string) => {
    const riskNum = parseInt(risk);
    if (riskNum <= 3) return 'bg-green-100 text-green-800';
    if (riskNum <= 6) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };
  const getRiskLabel = (risk: string) => {
    const riskNum = parseInt(risk);
    if (riskNum <= 3) return 'Low Risk';
    if (riskNum <= 6) return 'Medium Risk';
    return 'High Risk';
  };
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-foreground">
                  Loan Application Review
                </CardTitle>
                <p className="text-muted-foreground">
                  Review and approve loan applications through UiPath Action Center
                </p>
              </div>
            </div>
            <Separator />
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Application Details Section */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-blue-500" />
                Application Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="applicantName" className="text-sm font-medium">
                    Applicant Name
                  </Label>
                  <Input
                    id="applicantName"
                    name="applicantName"
                    value={formData.applicantName}
                    onChange={(e) => handleInputChange('applicantName', e.target.value)}
                    placeholder="Enter applicant name"
                    className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loanAmount" className="text-sm font-medium">
                    Loan Amount ($)
                  </Label>
                  <Input
                    id="loanAmount"
                    name="loanAmount"
                    type="number"
                    value={formData.loanAmount}
                    onChange={(e) => handleInputChange('loanAmount', e.target.value)}
                    placeholder="Enter loan amount"
                    step="0.01"
                    className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="creditScore" className="text-sm font-medium">
                    Credit Score
                  </Label>
                  <Input
                    id="creditScore"
                    name="creditScore"
                    type="number"
                    value={formData.creditScore}
                    onChange={(e) => handleInputChange('creditScore', e.target.value)}
                    placeholder="Enter credit score"
                    step="0.01"
                    className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="riskFactor" className="text-sm font-medium">
                    Risk Factor (1-10) *
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="riskFactor"
                      name="riskFactor"
                      type="number"
                      value={formData.riskFactor}
                      onChange={(e) => handleInputChange('riskFactor', e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Enter risk factor"
                      step="1"
                      min="1"
                      max="10"
                      required
                      className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                    />
                    {formData.riskFactor && (
                      <Badge className={getRiskBadgeColor(formData.riskFactor)}>
                        {getRiskLabel(formData.riskFactor)}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <Separator />
            {/* Review Comments Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-green-500" />
                Review Comments
              </h3>
              <div className="space-y-2">
                <Label htmlFor="reviewerComments" className="text-sm font-medium">
                  Reviewer Comments
                </Label>
                <Textarea
                  id="reviewerComments"
                  name="reviewerComments"
                  value={formData.reviewerComments}
                  onChange={(e) => handleInputChange('reviewerComments', e.target.value)}
                  placeholder="Enter your review comments and recommendations..."
                  rows={4}
                  className="transition-all duration-200 focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>
            <Separator />
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={handleApprove}
                disabled={!isFormValid || isSubmitting}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                size="lg"
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                {isSubmitting ? 'Processing...' : 'Approve Application'}
              </Button>
              <Button
                onClick={handleReject}
                disabled={!isFormValid || isSubmitting}
                variant="destructive"
                className="flex-1 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                size="lg"
              >
                <XCircle className="w-5 h-5 mr-2" />
                {isSubmitting ? 'Processing...' : 'Reject Application'}
              </Button>
            </div>
            {!isFormValid && (
              <div className="text-center text-sm text-muted-foreground bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <TrendingUp className="w-4 h-4 inline mr-1" />
                Please enter a risk factor to enable approval actions
              </div>
            )}
          </CardContent>
        </Card>
        {/* Footer */}
        <footer className="text-center mt-8 text-sm text-muted-foreground">
          © Powered by UiPath
        </footer>
      </div>
    </div>
  );
}