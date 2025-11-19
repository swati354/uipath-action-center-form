import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { LoanReviewForm } from '@/components/LoanReviewForm';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster } from '@/components/ui/sonner';
export function LoanReviewPage() {
  return (
    <div className="min-h-screen bg-background">
      <ThemeToggle />
      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link to="/">
          <Button variant="ghost" size="sm" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>
      {/* Main Content */}
      <LoanReviewForm />
      {/* Toast notifications */}
      <Toaster richColors closeButton />
    </div>
  );
}