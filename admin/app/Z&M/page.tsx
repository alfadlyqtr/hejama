'use client';
import React, { useState, useEffect } from 'react';

// --- Icon Components (from lucide-react) ---
// You will need to install lucide-react: npm i lucide-react --prefix admin

const Mail = ({ size = 20, strokeWidth = 2, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
);
const MessageSquare = ({ size = 20, strokeWidth = 2, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
);
const Check = ({ size = 16, strokeWidth = 2, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12" /></svg>
);
const Trash2 = ({ size = 16, strokeWidth = 2, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
);
const Clock = ({ size = 16, strokeWidth = 2, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
);
const Star = ({ size = 16, strokeWidth = 2, className = "", filled = false }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
);

// --- Helper to render stars ---
const RenderStars = ({ rating } : { rating: number }) => {
  return (
    <div className="flex items-center space-x-1 text-yellow-500">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={16} filled={i < rating} />
      ))}
      <span className="text-gray-600 text-sm ml-2">({rating}/5)</span>
    </div>
  );
};

// --- Main App Component ---
export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("testimonials");
  const [contacts, setContacts] = useState([] as any[]);
  const [testimonials, setTestimonials] = useState([] as any[]);
  const [isLoading, setIsLoading] = useState(true);

  // Data fetching function
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/data');
      if (!res.ok) throw new Error('Failed to fetch data');
      const data = await res.json();
      setContacts(data.contacts || []);
      setTestimonials(data.testimonials || []);
    } catch (error) {
      console.error(error);
      // Handle error display
    }
    setIsLoading(false);
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  const handleApprove = async (id: number) => {
    await fetch(`/api/admin/testimonials/approve`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    fetchData(); // Refetch data
  };

  const handleDeleteTestimonial = async (id: number) => {
    await fetch(`/api/admin/testimonials/delete`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    fetchData(); // Refetch data
  };
  
  const handleDeleteContact = async (id: number) => {
    await fetch(`/api/admin/contact-forms/delete`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    fetchData(); // Refetch data
  };

  const pendingTestimonials = testimonials.filter((t: any) => !t.is_approved);
  const approvedTestimonials = testimonials.filter((t: any) => t.is_approved);

  const formatTimestamp = (ts: string) => {
    return new Date(ts).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
  }

  if (isLoading) {
    return <div className="min-h-screen bg-gray-100 p-8 text-center text-gray-700">Loading data...</div>
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        <header className="mb-6 flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <div className="text-sm text-gray-600 mt-2 md:mt-0">
            Logged in as <span className="font-medium text-gray-900">/Z&M</span>
          </div>
        </header>

        <div className="mb-6">
          <div className="border-b border-gray-300">
            <nav className="-mb-px flex space-x-6">
              <button
                onClick={() => setActiveTab("testimonials")}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "testimonials"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <MessageSquare size={16} />
                <span>Testimonials</span>
                {pendingTestimonials.length > 0 && (
                  <span className="ml-2 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {pendingTestimonials.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab("contacts")}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "contacts"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <Mail size={16} />
                <span>Contact Forms</span>
              </button>
            </nav>
          </div>
        </div>

        <div>
          {activeTab === "testimonials" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Pending Approval ({pendingTestimonials.length})</h2>
                {pendingTestimonials.length > 0 ? (
                  <div className="bg-white rounded-lg shadow overflow-hidden">
                    <ul className="divide-y divide-gray-200">
                      {pendingTestimonials.map((item: any) => (
                        <li key={item.id} className="p-4 md:p-6">
                          <div className="flex justify-between items-start mb-2">
                             <RenderStars rating={item.rating} />
                             <span className="text-xs text-gray-500 flex items-center">
                                <Clock size={14} className="mr-1" />
                                {formatTimestamp(item.submitted_at)}
                            </span>
                          </div>
                          <blockquote className="text-gray-800 italic mb-3">"{item.text}"</blockquote>
                          <div className="flex flex-col md:flex-row justify-between items-center">
                            <span className="font-medium text-gray-600 text-sm mb-3 md:mb-0">- {item.name}</span>
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleApprove(item.id)}
                                className="flex items-center justify-center space-x-1 bg-green-500 hover:bg-green-600 text-white text-xs font-bold py-2 px-3 rounded-md transition duration-150"
                              >
                                <Check size={14} />
                                <span>Approve</span>
                              </button>
                              <button
                                onClick={() => handleDeleteTestimonial(item.id)}
                                className="flex items-center justify-center space-x-1 bg-red-500 hover:bg-red-600 text-white text-xs font-bold py-2 px-3 rounded-md transition duration-150"
                              >
                                <Trash2 size={14} />
                                <span>Delete</span>
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-gray-500">No pending testimonials.</p>
                )}
              </div>
              
              <div>
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Approved ({approvedTestimonials.length})</h2>
                 {approvedTestimonials.length > 0 ? (
                  <div className="bg-white rounded-lg shadow overflow-hidden">
                    <ul className="divide-y divide-gray-200">
                      {approvedTestimonials.map((item: any) => (
                        <li key={item.id} className="p-4 md:p-6">
                           <div className="flex justify-between items-start mb-2">
                             <RenderStars rating={item.rating} />
                             <span className="text-xs text-gray-500 flex items-center">
                                <Clock size={14} className="mr-1" />
                                {formatTimestamp(item.submitted_at)}
                            </span>
                          </div>
                          <blockquote className="text-gray-800 italic mb-3">"{item.text}"</blockquote>
                          <div className="flex flex-col md:flex-row justify-between items-center">
                            <span className="font-medium text-gray-600 text-sm mb-3 md:mb-0">- {item.name}</span>
                            <button
                              onClick={() => handleDeleteTestimonial(item.id)}
                              className="flex items-center justify-center space-x-1 bg-gray-300 hover:bg-gray-400 text-gray-800 text-xs font-bold py-2 px-3 rounded-md transition duration-150"
                            >
                              <Trash2 size={14} />
                              <span>Remove</span>
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-gray-500">No approved testimonials yet.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === "contacts" && (
            <div>
              <h2 className="text-xl font-semibold text-gray-700 mb-4">Contact Form Submissions ({contacts.length})</h2>
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <ul className="divide-y divide-gray-200">
                  {contacts.map((item: any) => (
                    <li key={item.id} className="p-4 md:p-6">
                      <div className="flex flex-col md:flex-row justify-between items-center mb-2">
                        <span className="font-semibold text-gray-900 mb-2 md:mb-0">{item.name}</span>
                        <span className="text-xs text-gray-500 flex items-center">
                          <Clock size={14} className="mr-1" />
                          {formatTimestamp(item.received_at)}
                        </span>
                      </div>
                      <a href={`tel:${item.phone}`} className="text-sm text-blue-600 hover:underline mb-3 block">{item.phone}</a>
                      <p className="text-gray-700 mb-4">{item.message}</p>
                      <button
                        onClick={() => handleDeleteContact(item.id)}
                        className="flex items-center justify-center space-x-1 bg-gray-300 hover:bg-gray-400 text-gray-800 text-xs font-bold py-2 px-3 rounded-md transition duration-150"
                      >
                        <Trash2 size={14} />
                        <span>Delete Submission</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
