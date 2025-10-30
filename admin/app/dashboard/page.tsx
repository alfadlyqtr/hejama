'use server';
import AdminDashboard from './AdminDashboard';
import LoginForm from './login-form';
import { auth } from '@/lib/auth';

export default async function Page() {
  const session = await auth();
  return session ? <AdminDashboard /> : <LoginForm />;
}
/*
      body: JSON.stringify({ id })
    });
    fetchData();
  };

  const handleDeleteTestimonial = async (id: number) => {
    await fetch(`/api/admin/testimonials/delete`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    fetchData();
  };
  
  const handleDeleteContact = async (id: number) => {
    await fetch(`/api/admin/contact-forms/delete`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    fetchData();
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
            Logged in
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
*/
