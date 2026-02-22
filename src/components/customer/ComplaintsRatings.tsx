
import React, { useState } from 'react';
import { Star, Camera, Send, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';

const ComplaintsRatings: React.FC = () => {
  const [complaintType, setComplaintType] = useState('');
  const [description, setDescription] = useState('');
  const [riderRating, setRiderRating] = useState(0);
  const [providerRating, setProviderRating] = useState(0);
  const [riderComment, setRiderComment] = useState('');
  const [providerComment, setProviderComment] = useState('');

  const complaintTypes = [
    'Lost Item',
    'Damaged Item',
    'Late Delivery',
    'Poor Service Quality',
    'Incorrect Order',
    'Other'
  ];

  const StarRating = ({ rating, onRatingChange, label }: { 
    rating: number; 
    onRatingChange: (rating: number) => void;
    label: string;
  }) => (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onRatingChange(star)}
            className={`p-1 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400`}
          >
            <Star className="h-6 w-6 fill-current" />
          </button>
        ))}
      </div>
    </div>
  );

  const handleComplaintSubmit = () => {
    // Handle complaint submission
    console.log('Complaint submitted:', { complaintType, description });
    alert('Your complaint has been received. We\'ll respond within 24 hours.');
  };

  const handleRatingSubmit = () => {
    // Handle rating submission
    console.log('Ratings submitted:', { riderRating, providerRating, riderComment, providerComment });
    alert('Thank you for your feedback!');
  };

  return (
    <div className="space-y-6">
      {/* File Complaint */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <AlertTriangle className="h-5 w-5 text-orange-500 mr-2" />
          File a Complaint
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Issue Type
            </label>
            <select 
              value={complaintType}
              onChange={(e) => setComplaintType(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="">Select issue type</option>
              {complaintTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Please describe the issue in detail..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              rows={4}
            />
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="outline" className="flex items-center">
              <Camera className="h-4 w-4 mr-2" />
              Add Photo
            </Button>
            <Button 
              onClick={handleComplaintSubmit}
              disabled={!complaintType || !description}
              className="bg-orange-500 hover:bg-orange-600"
            >
              <Send className="h-4 w-4 mr-2" />
              Submit Complaint
            </Button>
          </div>
        </div>
      </div>

      {/* Rate Service */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-lg font-semibold mb-4">Rate Your Experience</h3>
        
        <div className="space-y-6">
          <StarRating 
            rating={riderRating}
            onRatingChange={setRiderRating}
            label="Rate Rider (Punctuality, Professionalism)"
          />
          
          <div>
            <textarea
              value={riderComment}
              onChange={(e) => setRiderComment(e.target.value)}
              placeholder="Comment about rider service (optional)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              rows={2}
            />
          </div>

          <StarRating 
            rating={providerRating}
            onRatingChange={setProviderRating}
            label="Rate Provider (Cleaning Quality, Packaging)"
          />
          
          <div>
            <textarea
              value={providerComment}
              onChange={(e) => setProviderComment(e.target.value)}
              placeholder="Comment about cleaning service (optional)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              rows={2}
            />
          </div>

          <Button 
            onClick={handleRatingSubmit}
            disabled={!riderRating || !providerRating}
            className="w-full"
          >
            Submit Rating
          </Button>
        </div>
      </div>

      {/* Past Complaints Status */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-lg font-semibold mb-4">Complaint History</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-sm">Lost item - Order #ORD123</p>
              <p className="text-xs text-gray-600">Filed on Dec 1, 2024</p>
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
              Resolved
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintsRatings;
