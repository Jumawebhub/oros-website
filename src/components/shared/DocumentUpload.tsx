
import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, X, Camera } from 'lucide-react';
import { Button } from '../ui/button';
import { useToast } from '../../hooks/use-toast';

interface DocumentUploadProps {
  userType: 'rider' | 'provider';
  onUploadComplete: (documents: UploadedDocument[]) => void;
}

interface UploadedDocument {
  id: string;
  type: string;
  name: string;
  url: string;
  status: 'pending' | 'approved' | 'rejected';
  uploadDate: string;
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({ userType, onUploadComplete }) => {
  const { toast } = useToast();
  const [uploads, setUploads] = useState<UploadedDocument[]>([]);
  const [uploading, setUploading] = useState(false);

  const requiredDocuments = userType === 'rider' 
    ? ['National ID', 'Driving License', 'Motorbike Registration', 'Insurance Certificate']
    : ['National ID', 'Business License', 'Tax Certificate', 'Bank Statement'];

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>, docType: string) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      toast({
        title: "Invalid File Type",
        description: "Please upload images (JPG, PNG) or PDF files only.",
        variant: "destructive"
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please upload files smaller than 5MB.",
        variant: "destructive"
      });
      return;
    }

    setUploading(true);

    try {
      // In a real app, this would upload to a storage service
      // For demo, we'll create a local URL
      const url = URL.createObjectURL(file);
      
      const newDocument: UploadedDocument = {
        id: Date.now().toString(),
        type: docType,
        name: file.name,
        url,
        status: 'pending',
        uploadDate: new Date().toISOString()
      };

      const updatedUploads = [...uploads.filter(doc => doc.type !== docType), newDocument];
      setUploads(updatedUploads);
      onUploadComplete(updatedUploads);

      toast({
        title: "Document Uploaded",
        description: `${docType} uploaded successfully. Awaiting admin approval.`,
      });

    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to upload document. Please try again.",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
    }
  };

  const removeDocument = (docId: string) => {
    const updatedUploads = uploads.filter(doc => doc.id !== docId);
    setUploads(updatedUploads);
    onUploadComplete(updatedUploads);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'rejected': return <X className="h-5 w-5 text-red-500" />;
      default: return <FileText className="h-5 w-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Document Verification</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Upload the required documents for verification. All documents must be clear and valid.
        </p>
      </div>

      <div className="grid gap-4">
        {requiredDocuments.map((docType) => {
          const existingDoc = uploads.find(doc => doc.type === docType);
          
          return (
            <div key={docType} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium">{docType}</h4>
                {existingDoc && (
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(existingDoc.status)}`}>
                    {existingDoc.status.toUpperCase()}
                  </div>
                )}
              </div>

              {existingDoc ? (
                <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded p-3">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(existingDoc.status)}
                    <div>
                      <p className="text-sm font-medium">{existingDoc.name}</p>
                      <p className="text-xs text-gray-500">
                        Uploaded {new Date(existingDoc.uploadDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(existingDoc.url, '_blank')}
                    >
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeDocument(existingDoc.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    Upload {docType.toLowerCase()}
                  </p>
                  <div className="flex space-x-2 justify-center">
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={(e) => handleFileUpload(e, docType)}
                        className="hidden"
                        disabled={uploading}
                      />
                      <Button size="sm" disabled={uploading} asChild>
                        <span>
                          <Camera className="h-4 w-4 mr-2" />
                          Upload File
                        </span>
                      </Button>
                    </label>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
        <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Important Notes:</h4>
        <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
          <li>• All documents must be clear and readable</li>
          <li>• Documents should not be expired</li>
          <li>• File size should not exceed 5MB</li>
          <li>• Accepted formats: JPG, PNG, PDF</li>
          <li>• Verification typically takes 24-48 hours</li>
        </ul>
      </div>
    </div>
  );
};

export default DocumentUpload;
