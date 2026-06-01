'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import useSWR from 'swr';

// Luxury brand styling constants
const STATUS_COLORS = {
  New: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  Contacted: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'In Progress': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
  Ongoing: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
  Confirmed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  Completed: 'bg-teal-500/10 text-teal-400 border-teal-500/30',
  Rejected: 'bg-red-500/10 text-red-400 border-red-500/30',
  Cancelled: 'bg-red-500/10 text-red-400 border-red-500/30',
  Planning: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
  Active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  Inactive: 'bg-red-500/10 text-red-400 border-red-500/30'
};

const getStatusColor = (status) => STATUS_COLORS[status] || 'bg-neutral-500/10 text-neutral-400 border-neutral-500/30';

// Global SWR Fetcher
const fetcher = async (url, token) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  
  const res = await fetch(url, { headers });
  if (!res.ok) {
    const error = new Error('An error occurred while fetching dashboard data.');
    error.status = res.status;
    error.info = await res.json();
    throw error;
  }
  return res.json();
};

export default function AdminWorkspace() {
  const router = useRouter();
  const pathname = usePathname();
  
  // Auth Token & Local Session User
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('login');
  const [mounted, setMounted] = useState(false);

  // Authentication states
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Dynamic Toast Alerts
  const [toasts, setToasts] = useState([]);

  // Modal display states
  const [detailsModal, setDetailsModal] = useState({ open: false, title: '', content: null });
  const [eventModal, setEventModal] = useState({ open: false, id: null });
  const [taskModal, setTaskModal] = useState({ open: false, id: null });
  const [employeeModal, setEmployeeModal] = useState({ open: false, id: null });

  // Input forms states
  const [eventForm, setEventForm] = useState({ eventName: '', clientName: '', eventType: 'Wedding', eventDate: '', venue: '', budget: '', assignedTeam: '', status: 'Planning' });
  const [taskForm, setTaskForm] = useState({ taskTitle: '', assignedEmployee: '', priority: 'Medium', dueDate: '', status: 'Pending', description: '' });
  const [employeeForm, setEmployeeForm] = useState({ name: '', email: '', designation: '', phone: '', profileImage: '', status: 'Active' });
  const [profileForm, setProfileForm] = useState({ name: '', email: '', password: '' });

  // 1. Core SWR Cache Data Providers (Automatic Background Revalidation & Live Sinks)
  const { data: statsData, mutate: mutateStats } = useSWR(token ? ['/api/dashboard/stats', token] : null, ([url, t]) => fetcher(url, t));
  const { data: inquiriesData, mutate: mutateInquiries } = useSWR(token ? ['/api/inquiries', token] : null, ([url, t]) => fetcher(url, t));
  const { data: eventsData, mutate: mutateEvents } = useSWR(token ? ['/api/events', token] : null, ([url, t]) => fetcher(url, t));
  const { data: tasksData, mutate: mutateTasks } = useSWR(token ? ['/api/tasks', token] : null, ([url, t]) => fetcher(url, t));
  const { data: employeesData, mutate: mutateEmployees } = useSWR(token ? ['/api/employees', token] : null, ([url, t]) => fetcher(url, t));
  const { data: analyticsData, mutate: mutateAnalytics } = useSWR(token ? ['/api/analytics', token] : null, ([url, t]) => fetcher(url, t));

  // Auto trigger check of localStorage sessions on mount
  useEffect(() => {
    setMounted(true);
    const storedToken = localStorage.getItem('auth_token');
    const storedUser = localStorage.getItem('auth_user');
    
    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        const userObj = JSON.parse(storedUser);
        setUser(userObj);
        
        // Sync active pathname state
        const tab = pathname.replace('/admin/', '');
        const validTabs = ['dashboard', 'events', 'inquiries', 'tasks', 'employees', 'analytics', 'settings'];
        if (validTabs.includes(tab)) {
          setActiveTab(tab);
        } else {
          setActiveTab('dashboard');
          router.push('/admin/dashboard');
        }
      } catch (e) {
        handleLogout();
      }
    } else {
      setActiveTab('login');
      if (pathname !== '/admin/login' && pathname !== '/admin') {
        router.push('/admin/login');
      }
    }
  }, []);

  // Sync tab updates on pathname adjustments
  useEffect(() => {
    if (!mounted || !token) return;
    const tab = pathname.replace('/admin/', '');
    const validTabs = ['dashboard', 'events', 'inquiries', 'tasks', 'employees', 'analytics', 'settings'];
    if (validTabs.includes(tab)) {
      setActiveTab(tab);
    }
  }, [pathname, token]);

  const showToast = (message, isSuccess = true) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, isSuccess }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    setAuthPassword('');
    setActiveTab('login');
    router.push('/admin/login');
    showToast('Logged out of control center.', true);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: authEmail, password: authPassword })
      });
      
      const data = await res.json();
      
      if (res.ok && data.success) {
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('auth_user', JSON.stringify(data.user));
        
        setProfileForm({ name: data.user.name, email: data.user.email, password: '' });
        setActiveTab('dashboard');
        router.push('/admin/dashboard');
        showToast('Administrative authorization granted.', true);
      } else {
        setAuthError(data.error || 'Invalid credentials provided.');
      }
    } catch (err) {
      console.error(err);
      setAuthError('Server response error. Verify connection.');
    } finally {
      setAuthLoading(false);
    }
  };

  const switchTab = (tabName) => {
    if (!token) return;
    setActiveTab(tabName);
    router.push(`/admin/${tabName}`);
  };

  const formatDate = (dateVal) => {
    if (!dateVal) return 'N/A';
    return new Date(dateVal).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  const formatFullDate = (dateVal) => {
    if (!dateVal) return 'N/A';
    return new Date(dateVal).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  // ══════════════════ CRUD OPERATIONS WITH OPTIMISTIC CACHE MUTATIONS ══════════════════

  // INQUIRIES
  const updateInquiryStatus = async (id, newStatus) => {
    const previousInquiries = inquiriesData?.inquiries || [];
    
    // 1. Optimistic Update (Instantly refresh UI state local cache)
    const optimisticList = previousInquiries.map(inq => 
      inq._id === id ? { ...inq, status: newStatus } : inq
    );
    mutateInquiries({ success: true, inquiries: optimisticList }, false);
    
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        showToast('Inquiry status updated successfully.', true);
      } else {
        showToast(data.error || 'Failed to update status.', false);
        mutateInquiries(); // rollback
      }
    } catch (err) {
      console.error(err);
      showToast('Connection error updating status.', false);
      mutateInquiries(); // rollback
    } finally {
      mutateInquiries();
      mutateStats();
      mutateAnalytics();
    }
  };

  const deleteInquiry = async (id) => {
    const confirmDelete = confirm('Are you sure you want to permanently delete this inquiry?');
    if (!confirmDelete) return;

    const previousInquiries = inquiriesData?.inquiries || [];
    const optimisticList = previousInquiries.filter(inq => inq._id !== id);
    mutateInquiries({ success: true, inquiries: optimisticList }, false);

    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        showToast('Inquiry deleted successfully.', true);
      } else {
        showToast(data.error || 'Failed to delete inquiry.', false);
        mutateInquiries();
      }
    } catch (err) {
      console.error(err);
      showToast('Connection error deleting inquiry.', false);
      mutateInquiries();
    } finally {
      mutateInquiries();
      mutateStats();
      mutateAnalytics();
    }
  };

  // EVENTS
  const handleEventFormSubmit = async (e) => {
    e.preventDefault();
    const eventId = eventModal.id;
    const previousEvents = eventsData?.events || [];
    
    const inputPayload = {
      eventName: eventForm.eventName,
      clientName: eventForm.clientName,
      eventType: eventForm.eventType,
      eventDate: eventForm.eventDate,
      venue: eventForm.venue,
      budget: parseFloat(eventForm.budget) || 0,
      assignedTeam: eventForm.assignedTeam || 'Aurelian Concierge Team',
      status: eventForm.status
    };

    // Optimistic Update
    if (eventId) {
      const optimisticList = previousEvents.map(evt => 
        evt._id === eventId ? { ...evt, ...inputPayload } : evt
      );
      mutateEvents({ success: true, events: optimisticList }, false);
    } else {
      const optimisticList = [...previousEvents, { ...inputPayload, _id: 'temp-id', createdAt: new Date().toISOString() }];
      mutateEvents({ success: true, events: optimisticList }, false);
    }

    setEventModal({ open: false, id: null });

    try {
      const endpoint = eventId ? `/api/events/${eventId}` : '/api/events';
      const method = eventId ? 'PUT' : 'POST';
      
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(inputPayload)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showToast(eventId ? 'Event details successfully updated.' : 'Luxury event scheduled successfully.', true);
      } else {
        showToast(data.error || 'Failed to save event details.', false);
        mutateEvents();
      }
    } catch (err) {
      console.error(err);
      showToast('Connection error during event curation.', false);
      mutateEvents();
    } finally {
      mutateEvents();
      mutateStats();
      mutateAnalytics();
    }
  };

  const deleteEvent = async (id) => {
    const confirmDelete = confirm('Are you sure you want to permanently delete this event?');
    if (!confirmDelete) return;

    const previousEvents = eventsData?.events || [];
    const optimisticList = previousEvents.filter(evt => evt._id !== id);
    mutateEvents({ success: true, events: optimisticList }, false);

    try {
      const res = await fetch(`/api/events/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        showToast('Event permanently deleted.', true);
      } else {
        showToast(data.error || 'Failed to delete event.', false);
        mutateEvents();
      }
    } catch (err) {
      console.error(err);
      showToast('Connection error deleting event.', false);
      mutateEvents();
    } finally {
      mutateEvents();
      mutateStats();
      mutateAnalytics();
    }
  };

  // TASKS
  const handleTaskFormSubmit = async (e) => {
    e.preventDefault();
    const taskId = taskModal.id;
    const previousTasks = tasksData?.tasks || [];
    
    const inputPayload = {
      taskTitle: taskForm.taskTitle,
      assignedEmployee: taskForm.assignedEmployee,
      priority: taskForm.priority,
      dueDate: taskForm.dueDate,
      status: taskForm.status,
      description: taskForm.description || ''
    };

    // Optimistic Update
    if (taskId) {
      const optimisticList = previousTasks.map(tsk => 
        tsk._id === taskId ? { ...tsk, ...inputPayload } : tsk
      );
      mutateTasks({ success: true, tasks: optimisticList }, false);
    } else {
      const optimisticList = [...previousTasks, { ...inputPayload, _id: 'temp-id', createdAt: new Date().toISOString() }];
      mutateTasks({ success: true, tasks: optimisticList }, false);
    }

    setTaskModal({ open: false, id: null });

    try {
      const endpoint = taskId ? `/api/tasks/${taskId}` : '/api/tasks';
      const method = taskId ? 'PUT' : 'POST';
      
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(inputPayload)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showToast(taskId ? 'Task successfully updated.' : 'Task delegated successfully.', true);
      } else {
        showToast(data.error || 'Failed to save task.', false);
        mutateTasks();
      }
    } catch (err) {
      console.error(err);
      showToast('Connection error saving task.', false);
      mutateTasks();
    } finally {
      mutateTasks();
      mutateStats();
      mutateAnalytics();
    }
  };

  const markTaskComplete = async (id) => {
    const previousTasks = tasksData?.tasks || [];
    const optimisticList = previousTasks.map(tsk => 
      tsk._id === id ? { ...tsk, status: 'Completed' } : tsk
    );
    mutateTasks({ success: true, tasks: optimisticList }, false);

    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ status: 'Completed' })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showToast('Task marked complete!', true);
      } else {
        showToast(data.error || 'Failed to complete task.', false);
        mutateTasks();
      }
    } catch (err) {
      console.error(err);
      showToast('Connection error updating status.', false);
      mutateTasks();
    } finally {
      mutateTasks();
      mutateStats();
      mutateAnalytics();
    }
  };

  const deleteTask = async (id) => {
    const confirmDelete = confirm('Are you sure you want to permanently delete this task?');
    if (!confirmDelete) return;

    const previousTasks = tasksData?.tasks || [];
    const optimisticList = previousTasks.filter(tsk => tsk._id !== id);
    mutateTasks({ success: true, tasks: optimisticList }, false);

    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        showToast('Task permanently deleted.', true);
      } else {
        showToast(data.error || 'Failed to delete task.', false);
        mutateTasks();
      }
    } catch (err) {
      console.error(err);
      showToast('Connection error deleting task.', false);
      mutateTasks();
    } finally {
      mutateTasks();
      mutateStats();
      mutateAnalytics();
    }
  };

  // EMPLOYEES
  const handleEmployeeFormSubmit = async (e) => {
    e.preventDefault();
    const empId = employeeModal.id;
    const previousEmployees = employeesData?.employees || [];
    
    const inputPayload = {
      name: employeeForm.name,
      email: employeeForm.email,
      designation: employeeForm.designation,
      phone: employeeForm.phone || '',
      profileImage: employeeForm.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      status: employeeForm.status
    };

    // Optimistic Update
    if (empId) {
      const optimisticList = previousEmployees.map(emp => 
        emp._id === empId ? { ...emp, ...inputPayload } : emp
      );
      mutateEmployees({ success: true, employees: optimisticList }, false);
    } else {
      const optimisticList = [...previousEmployees, { ...inputPayload, _id: 'temp-id', createdAt: new Date().toISOString() }];
      mutateEmployees({ success: true, employees: optimisticList }, false);
    }

    setEmployeeModal({ open: false, id: null });

    try {
      const endpoint = empId ? `/api/employees/${empId}` : '/api/employees';
      const method = empId ? 'PUT' : 'POST';
      
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(inputPayload)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showToast(empId ? 'Employee details successfully updated.' : 'Employee successfully registered.', true);
      } else {
        showToast(data.error || 'Failed to save employee profile.', false);
        mutateEmployees();
      }
    } catch (err) {
      console.error(err);
      showToast('Connection error during employee saving.', false);
      mutateEmployees();
    } finally {
      mutateEmployees();
      mutateStats();
      mutateAnalytics();
    }
  };

  const deleteEmployee = async (id) => {
    const confirmDelete = confirm('Are you sure you want to permanently delete this employee?');
    if (!confirmDelete) return;

    const previousEmployees = employeesData?.employees || [];
    const optimisticList = previousEmployees.filter(emp => emp._id !== id);
    mutateEmployees({ success: true, employees: optimisticList }, false);

    try {
      const res = await fetch(`/api/employees/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        showToast('Employee deleted successfully.', true);
      } else {
        showToast(data.error || 'Failed to delete employee.', false);
        mutateEmployees();
      }
    } catch (err) {
      console.error(err);
      showToast('Connection error during employee deletion.', false);
      mutateEmployees();
    } finally {
      mutateEmployees();
      mutateStats();
      mutateAnalytics();
    }
  };

  // PROFILE SETTINGS
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    const payload = { name: profileForm.name, email: profileForm.email };
    if (profileForm.password) payload.password = profileForm.password;

    try {
      const res = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Administrative profile settings updated successfully.', true);
        localStorage.setItem('auth_user', JSON.stringify(data.user));
        setUser(data.user);
        setProfileForm(prev => ({ ...prev, password: '' }));
      } else {
        showToast(data.error || 'Failed to update administrative profile settings.', false);
      }
    } catch (err) {
      console.error(err);
      showToast('Connection error updating profile settings.', false);
    }
  };

  if (!mounted) return null;

  // ══════════════════ VIEW: LOGIN INTERFACE ══════════════════
  if (activeTab === 'login' || !token) {
    return (
      <div className="font-body-md min-h-screen relative bg-[#0c0b09] flex items-center justify-center px-4">
        {/* Toast notifications portal */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 max-w-sm w-full">
          {toasts.map(t => (
            <div key={t.id} className={`glass-card p-6 rounded-xl border shadow-2xl transition-all duration-500 flex items-start gap-4 ${t.isSuccess ? 'border-[#d4af37]/35' : 'border-red-500/30'}`}>
              <span className={`material-symbols-outlined text-[24px] ${t.isSuccess ? 'text-[#d4af37]' : 'text-red-500'}`}>
                {t.isSuccess ? 'check_circle' : 'error'}
              </span>
              <div className="flex-1 min-w-0">
                <p className={`font-label-sm text-[10px] uppercase tracking-wider ${t.isSuccess ? 'text-[#d4af37]' : 'text-red-500'} font-bold mb-1`}>
                  {t.isSuccess ? 'Aurelian Concierge' : 'Notice'}
                </p>
                <p className="font-body-md text-[13px] text-[#ede9e0]/80 leading-relaxed">{t.message}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Ambient Luxury Glows */}
        <div className="absolute -z-10 top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[10%] left-[20%] w-[300px] h-[300px] rounded-full bg-[#d4af37]/3 blur-[120px]"></div>
          <div className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] rounded-full bg-[#f5d76e]/2 blur-[150px]"></div>
        </div>

        <div className="glass-card max-w-md w-full p-10 rounded-2xl shadow-2xl border border-[#d4af37]/20 relative overflow-hidden">
          <div className="text-center mb-10">
            <div className="w-14 h-14 rounded-full border border-[#d4af37]/35 flex items-center justify-center mb-6 mx-auto bg-gradient-to-b from-[#1c1a16] to-[#0c0b09] shadow-[0_0_20px_rgba(212,175,55,0.1)]">
              <span className="font-headline-lg text-[22px] text-[#d4af37] select-none tracking-normal" style={{ fontFamily: 'Bodoni Moda, serif' }}>A</span>
            </div>
            <h1 className="font-headline-md text-[30px] text-transparent bg-clip-text bg-gradient-to-r from-[#f5d76e] via-[#d4af37] to-[#f5d76e] tracking-wider mb-2" style={{ fontFamily: 'Bodoni Moda, serif' }}>AURELIAN</h1>
            <p className="font-label-sm text-[10px] tracking-[0.4em] uppercase text-[#ede9e0]/40">Administrative Portal</p>
          </div>

          {authError && (
            <div className="mb-6 p-4 rounded-lg bg-red-950/40 border border-red-500/20 text-red-300 text-sm">
              {authError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Email Address</label>
              <input 
                type="email" 
                placeholder="concierge@aurelian.com" 
                value={authEmail}
                onChange={e => setAuthEmail(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-[#d4af37]/20 focus:border-[#d4af37] focus:ring-0 px-0 py-3 text-body-md transition-all placeholder:text-[#ede9e0]/20" 
                required 
              />
            </div>
            <div className="space-y-1">
              <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={authPassword}
                onChange={e => setAuthPassword(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-[#d4af37]/20 focus:border-[#d4af37] focus:ring-0 px-0 py-3 text-body-md transition-all placeholder:text-[#ede9e0]/20" 
                required 
              />
            </div>
            <button 
              type="submit" 
              disabled={authLoading}
              className="w-full gradient-btn-gold py-4 text-xs font-label-sm uppercase tracking-[0.2em] rounded-sm transition-all duration-500 mt-6"
            >
              {authLoading ? 'Authorizing...' : 'Access Controls'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Extract counts safely from caching API
  const counts = statsData?.stats || {
    totalInquiries: 0,
    totalEvents: 0,
    totalEmployees: 0,
    totalTasks: 0,
    activeEvents: 0,
    pendingTasks: 0,
    completedEvents: 0,
    newInquiries: 0
  };

  const recentInquiriesList = statsData?.recentInquiries || [];
  const operationsLog = statsData?.recentActivities || [];

  // ══════════════════ VIEW: CONTROL CENTER WORKSPACE ══════════════════
  return (
    <div className="min-h-screen flex bg-[#0c0b09] text-[#ede9e0] relative font-body-md">
      
      {/* Toast notifications portal */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 max-w-sm w-full">
        {toasts.map(t => (
          <div key={t.id} className={`glass-card p-6 rounded-xl border shadow-2xl transition-all duration-500 flex items-start gap-4 ${t.isSuccess ? 'border-[#d4af37]/35' : 'border-red-500/30'}`}>
            <span className={`material-symbols-outlined text-[24px] ${t.isSuccess ? 'text-[#d4af37]' : 'text-red-500'}`}>
              {t.isSuccess ? 'check_circle' : 'error'}
            </span>
            <div className="flex-1 min-w-0">
              <p className={`font-label-sm text-[10px] uppercase tracking-wider ${t.isSuccess ? 'text-[#d4af37]' : 'text-red-500'} font-bold mb-1`}>
                {t.isSuccess ? 'Aurelian Concierge' : 'Notice'}
              </p>
              <p className="font-body-md text-[13px] text-[#ede9e0]/85 leading-relaxed">{t.message}</p>
            </div>
            <button onClick={() => setToasts(prev => prev.filter(item => item.id !== t.id))} className="text-[#ede9e0]/40 hover:text-[#ede9e0] transition-colors">
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        ))}
      </div>

      {/* Ambient Luxury Glows */}
      <div className="absolute -z-10 top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-[300px] h-[300px] rounded-full bg-[#d4af37]/3 blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] rounded-full bg-[#f5d76e]/2 blur-[150px]"></div>
      </div>

      {/* LEFT SIDEBAR NAVIGATION */}
      <aside className="w-64 border-r border-[#d4af37]/10 bg-[#070605] flex flex-col shrink-0">
        <div className="p-6 border-b border-[#d4af37]/10 flex flex-col items-center">
          <h2 className="font-headline-md text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#f5d76e] via-[#d4af37] to-[#f5d76e] tracking-wider" style={{ fontFamily: 'Bodoni Moda, serif' }}>AURELIAN</h2>
          <span className="text-[9px] mt-1 border border-[#d4af37]/40 px-2 py-0.5 rounded text-[#d4af37] font-label-sm tracking-widest uppercase">Concierge Admin</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
            { id: 'events', label: 'Events', icon: 'celebration' },
            { id: 'inquiries', label: 'Inquiries', icon: 'mail', badge: counts.newInquiries > 0 ? counts.newInquiries : null },
            { id: 'tasks', label: 'Tasks', icon: 'assignment', badge: counts.pendingTasks > 0 ? counts.pendingTasks : null },
            { id: 'employees', label: 'Employees', icon: 'badge' },
            { id: 'analytics', label: 'Analytics', icon: 'analytics' },
            { id: 'settings', label: 'Settings', icon: 'settings' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-lg text-xs font-label-sm uppercase tracking-wider transition-all ${
                activeTab === tab.id
                  ? 'text-[#d4af37] bg-[#d4af37]/5 border border-[#d4af37]/20 shadow-[0_0_12px_rgba(212,175,55,0.05)]'
                  : 'text-[#ede9e0]/70 hover:text-[#d4af37] hover:bg-[#d4af37]/5 border border-transparent hover:border-[#d4af37]/10'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
                <span>{tab.label}</span>
              </div>
              {tab.badge && (
                <span className="bg-[#d4af37] text-black font-bold px-2 py-0.5 rounded-full text-[9px]">{tab.badge}</span>
              )}
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-[#d4af37]/10">
          <button onClick={handleLogout} className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-xs font-label-sm uppercase tracking-wider text-red-400 hover:bg-red-500/10 transition-all">
            <span className="material-symbols-outlined text-[18px]">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN RIGHT CONTENT SECTION */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* TOP NAVIGATION BAR */}
        <header className="h-20 border-b border-[#d4af37]/10 bg-[#070605]/70 flex items-center justify-between px-10 sticky top-0 z-30 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#d4af37]">shield_person</span>
            <span class="text-xs uppercase tracking-[0.2em] text-[#ede9e0]/60">Aurelian Controls Center Workspace</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-label-sm text-xs text-[#ede9e0]/80">Welcome, {user?.name || 'Concierge Administrator'}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-10 space-y-10">

          {/* ════════ Tab 1: DASHBOARD OVERVIEW ════════ */}
          {activeTab === 'dashboard' && (
            <div className="space-y-10">
              <div className="flex justify-between items-center border-b border-[#d4af37]/10 pb-6">
                <div>
                  <h2 className="font-headline-md text-3xl tracking-wide" style={{ fontFamily: 'Bodoni Moda, serif', fontStyle: 'italic' }}>Administrative Overview</h2>
                  <p className="text-xs text-[#ede9e0]/50 mt-1">Real-time indicators across inquiries, tasks, and luxury event planning portfolios.</p>
                </div>
                <button 
                  onClick={() => {
                    mutateStats();
                    showToast('Cache revalidated in background.', true);
                  }} 
                  className="w-10 h-10 rounded-full border border-[#d4af37]/20 flex items-center justify-center hover:bg-[#d4af37]/10 transition-colors" 
                  title="Reload Stats"
                >
                  <span className="material-symbols-outlined text-[20px] text-[#d4af37]">sync</span>
                </button>
              </div>

              {/* Quick Statistics Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total inquiries inbox', val: counts.totalInquiries, icon: 'mail' },
                  { label: 'Active Events', val: counts.activeEvents, icon: 'celebration' },
                  { label: 'Pending operations tasks', val: counts.pendingTasks, icon: 'assignment' },
                  { label: 'Completed events catalog', val: counts.completedEvents, icon: 'task_alt' }
                ].map((stat, i) => (
                  <div key={i} className="glass-card p-6 rounded-xl relative overflow-hidden flex flex-col justify-between h-32 hover:border-[#d4af37]/30 transition-all">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-1">{stat.label}</span>
                      <h3 className="text-3xl font-headline-md text-transparent bg-clip-text bg-gradient-to-r from-[#f5d76e] via-[#d4af37] to-[#f5d76e]">{stat.val}</h3>
                    </div>
                    <div className="absolute bottom-4 right-4 opacity-15">
                      <span className="material-symbols-outlined text-[48px] text-[#d4af37]">{stat.icon}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Splits: Inquiries Inbox + Operations Log */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Area: Recent Inquiries Table */}
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="font-headline-md text-xl tracking-wider text-[#d4af37]">Recent Inbox Inquiries</h3>
                  <div className="glass-card rounded-xl overflow-hidden border border-[#d4af37]/15">
                    <div className="overflow-x-auto w-full">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-black/60 border-b border-[#d4af37]/10 text-[#ede9e0]/40 uppercase tracking-widest font-label-sm">
                            <th className="p-4">Client Name</th>
                            <th class="p-4">Submission Date</th>
                            <th class="p-4">Event Type</th>
                            <th class="p-4">Status</th>
                            <th class="p-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentInquiriesList.length === 0 ? (
                            <tr>
                              <td colSpan="5" className="p-8 text-center text-[#ede9e0]/40 italic">Inquiry inbox is empty.</td>
                            </tr>
                          ) : (
                            recentInquiriesList.map(inq => (
                              <tr key={inq._id} className="border-b border-[#d4af37]/5 hover:bg-[#d4af37]/3 transition-colors">
                                <td className="p-4 font-headline-md text-sm text-[#ede9e0]">{inq.name}</td>
                                <td className="p-4 text-[#ede9e0]/60">{formatDate(inq.createdAt)}</td>
                                <td className="p-4"><span className={`px-2 py-0.5 rounded border text-[9px] uppercase tracking-wider ${getStatusColor(inq.eventType)}`}>{inq.eventType}</span></td>
                                <td className="p-4"><span className={`px-2.5 py-0.5 rounded border text-[9px] uppercase tracking-wider ${getStatusColor(inq.status)}`}>{inq.status}</span></td>
                                <td className="p-4 text-right flex justify-end gap-2">
                                  <button 
                                    onClick={() => {
                                      setDetailsModal({
                                        open: true,
                                        title: 'Luxury Inquiry Specification',
                                        content: (
                                          <div className="space-y-6">
                                            <div className="grid grid-cols-2 gap-4 border-b border-[#d4af37]/15 pb-4">
                                              <div>
                                                <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Prospect Client</span>
                                                <p className="font-headline-md text-base text-[#ede9e0]">{inq.name}</p>
                                              </div>
                                              <div>
                                                <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Event Category</span>
                                                <p className="font-semibold text-xs text-[#d4af37] uppercase tracking-wider mt-0.5">{inq.eventType}</p>
                                              </div>
                                            </div>
                                            
                                            <div className="grid grid-cols-2 gap-4 border-b border-[#d4af37]/15 pb-4">
                                              <div>
                                                <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Email Address</span>
                                                <a href={`mailto:${inq.email}`} className="text-xs hover:underline text-[#ede9e0]/80">{inq.email}</a>
                                              </div>
                                              <div>
                                                <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Phone Contact</span>
                                                <a href={`tel:${inq.phone}`} className="text-xs hover:underline text-[#ede9e0]/80">{inq.phone}</a>
                                              </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 border-b border-[#d4af37]/15 pb-4">
                                              <div>
                                                <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Event Date Target</span>
                                                <p className="text-xs font-semibold text-[#ede9e0]">{formatDate(inq.eventDate)}</p>
                                              </div>
                                              <div>
                                                <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Budget Allocation</span>
                                                <p className="text-xs font-semibold text-[#d4af37]">{inq.budget ? `$${inq.budget.toLocaleString()}` : 'N/A'}</p>
                                              </div>
                                            </div>

                                            <div className="border-b border-[#d4af37]/15 pb-4">
                                              <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Submission Message Target</span>
                                              <p className="bg-black/30 p-3 rounded-lg border border-[#d4af37]/5 italic leading-relaxed text-[#ede9e0]/80 mt-1">{inq.message}</p>
                                            </div>

                                            <div className="flex justify-between items-center">
                                              <div>
                                                <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Submission Date Log</span>
                                                <p className="text-[10px] text-[#ede9e0]/50">{formatFullDate(inq.createdAt)}</p>
                                              </div>
                                              <div>
                                                <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Inbox Status</span>
                                                <span className={`px-2.5 py-0.5 rounded border text-[9px] uppercase font-bold tracking-widest mt-1 block ${getStatusColor(inq.status)}`}>{inq.status}</span>
                                              </div>
                                            </div>
                                          </div>
                                        )
                                      });
                                    }} 
                                    className="border border-[#d4af37]/35 px-3 py-1 rounded text-[9px] font-label-sm uppercase tracking-wider text-[#d4af37] hover:bg-[#d4af37]/10 transition-colors"
                                  >
                                    Details
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Right Area: Combined Activity Logs */}
                <div className="lg:col-span-4 space-y-4">
                  <h3 className="font-headline-md text-xl tracking-wider text-[#d4af37]">Operations Log Feed</h3>
                  <div className="glass-card p-6 rounded-xl space-y-6">
                    {operationsLog.length === 0 ? (
                      <p className="text-xs text-[#ede9e0]/40 italic text-center py-6">No recent actions recorded.</p>
                    ) : (
                      operationsLog.map((act, idx) => {
                        const icon = act.type === 'inquiry' ? 'mail' : act.type === 'event' ? 'celebration' : 'assignment';
                        const border = act.type === 'inquiry' ? 'border-blue-500/20' : act.type === 'event' ? 'border-[#d4af37]/20' : 'border-indigo-500/20';
                        return (
                          <div key={idx} className={`flex gap-4 items-start p-3.5 rounded-lg border bg-[#d4af37]/2 ${border}`}>
                            <span className="material-symbols-outlined text-[18px] text-[#d4af37] pt-0.5">{icon}</span>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-bold text-[#ede9e0] truncate">{act.title}</h4>
                              <p className="text-[10px] text-[#ede9e0]/50 mt-0.5 leading-relaxed">{act.desc}</p>
                              <span className="text-[8px] text-[#ede9e0]/30 uppercase block mt-1">{formatDate(act.time)}</span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ════════ Tab 2: EVENTS PORTFOLIO CRUD ════════ */}
          {activeTab === 'events' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center border-b border-[#d4af37]/10 pb-6">
                <div>
                  <h2 className="font-headline-md text-3xl tracking-wide" style={{ fontFamily: 'Bodoni Moda, serif', fontStyle: 'italic' }}>Event Showcase Catalog</h2>
                  <p className="text-xs text-[#ede9e0]/50 mt-1">Configure active luxury showcases and track ongoing customer planners.</p>
                </div>
                <button 
                  onClick={() => {
                    setEventForm({ eventName: '', clientName: '', eventType: 'Wedding', eventDate: '', venue: '', budget: '', assignedTeam: '', status: 'Planning' });
                    setEventModal({ open: true, id: null });
                  }} 
                  className="gradient-btn-gold px-5 py-2.5 rounded-sm text-xs font-label-sm uppercase tracking-wider flex items-center gap-2 transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">add_circle</span>
                  Schedule Event
                </button>
              </div>

              <div className="glass-card rounded-xl overflow-hidden border border-[#d4af37]/15">
                <div className="overflow-x-auto w-full">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-black/60 border-b border-[#d4af37]/10 text-[#ede9e0]/40 uppercase tracking-widest font-label-sm">
                        <th className="p-4">Event Details</th>
                        <th className="p-4">Client</th>
                        <th className="p-4">Schedule Date</th>
                        <th className="p-4">Venue &amp; Budget</th>
                        <th className="p-4">Assigned Operations Team</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {!eventsData ? (
                        <tr>
                          <td colSpan="7" className="p-8 text-center text-[#ede9e0]/40 italic">Syncing event catalog...</td>
                        </tr>
                      ) : eventsData.events?.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="p-8 text-center text-[#ede9e0]/40 italic">Event catalog is empty. Create one above.</td>
                        </tr>
                      ) : (
                        eventsData.events?.map(evt => (
                          <tr key={evt._id} className="border-b border-[#d4af37]/5 hover:bg-[#d4af37]/3 transition-colors">
                            <td className="p-4 font-headline-md text-sm text-[#ede9e0]">{evt.eventName}</td>
                            <td className="p-4 text-[#ede9e0]/70">{evt.clientName}</td>
                            <td className="p-4"><span className={`px-2 py-0.5 rounded border text-[9px] uppercase tracking-wider ${getStatusColor(evt.eventType)}`}>{evt.eventType}</span></td>
                            <td className="p-4 text-[#ede9e0]/70">{formatDate(evt.eventDate)}</td>
                            <td className="p-4">
                              <div className="font-bold text-[#ede9e0]/80">{evt.venue}</div>
                              <div className="text-[10px] text-[#d4af37] font-semibold mt-0.5">${evt.budget?.toLocaleString()}</div>
                            </td>
                            <td className="p-4 text-[#ede9e0]/70">{evt.assignedTeam}</td>
                            <td className="p-4"><span className={`px-2.5 py-0.5 rounded border text-[9px] uppercase tracking-wider ${getStatusColor(evt.status)}`}>{evt.status}</span></td>
                            <td className="p-4 text-right flex justify-end gap-2 pt-5">
                              <button 
                                onClick={() => {
                                  setEventForm({
                                    eventName: evt.eventName,
                                    clientName: evt.clientName,
                                    eventType: evt.eventType,
                                    eventDate: evt.eventDate ? evt.eventDate.split('T')[0] : '',
                                    venue: evt.venue,
                                    budget: evt.budget,
                                    assignedTeam: evt.assignedTeam,
                                    status: evt.status
                                  });
                                  setEventModal({ open: true, id: evt._id });
                                }} 
                                className="border border-[#d4af37]/35 px-3 py-1.5 rounded text-[9px] font-label-sm uppercase tracking-wider text-[#d4af37] hover:bg-[#d4af37]/10 transition-colors"
                              >
                                Edit
                              </button>
                              <button 
                                onClick={() => deleteEvent(evt._id)} 
                                className="border border-red-500/30 px-3 py-1.5 rounded text-[9px] font-label-sm uppercase tracking-wider text-red-400 hover:bg-red-500/10 transition-colors"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ════════ Tab 3: CUSTOMER INQUIRIES WORKSPACE ════════ */}
          {activeTab === 'inquiries' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center border-b border-[#d4af37]/10 pb-6">
                <div>
                  <h2 className="font-headline-md text-3xl tracking-wide" style={{ fontFamily: 'Bodoni Moda, serif', fontStyle: 'italic' }}>Inquiry Inbox Workspace</h2>
                  <p className="text-xs text-[#ede9e0]/50 mt-1">Detailed planning specifications transmitted from website prospects.</p>
                </div>
                <button 
                  onClick={() => {
                    mutateInquiries();
                    showToast('Inbox data revalidated.', true);
                  }} 
                  className="w-10 h-10 rounded-full border border-[#d4af37]/20 flex items-center justify-center hover:bg-[#d4af37]/10 transition-colors" 
                  title="Reload Inbox"
                >
                  <span className="material-symbols-outlined text-[20px] text-[#d4af37]">sync</span>
                </button>
              </div>

              <div className="glass-card rounded-xl overflow-hidden border border-[#d4af37]/15">
                <div className="overflow-x-auto w-full">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-black/60 border-b border-[#d4af37]/10 text-[#ede9e0]/40 uppercase tracking-widest font-label-sm">
                        <th className="p-4">Prospect Client</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Target Date</th>
                        <th className="p-4">Assigned Budget</th>
                        <th className="p-4">Submission Message Preview</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {!inquiriesData ? (
                        <tr>
                          <td colSpan="7" className="p-8 text-center text-[#ede9e0]/40 italic">Syncing inquiries...</td>
                        </tr>
                      ) : inquiriesData.inquiries?.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="p-8 text-center text-[#ede9e0]/40 italic">Inbox is empty.</td>
                        </tr>
                      ) : (
                        inquiriesData.inquiries?.map(inq => (
                          <tr key={inq._id} className="border-b border-[#d4af37]/5 hover:bg-[#d4af37]/3 transition-colors">
                            <td className="p-4 font-headline-md text-sm text-[#ede9e0]">
                              <div>{inq.name}</div>
                              <div className="text-[10px] text-[#ede9e0]/40 mt-1 font-semibold flex flex-col gap-0.5">
                                <a href={`mailto:${inq.email}`} className="hover:underline text-left">{inq.email}</a>
                                <a href={`tel:${inq.phone}`} className="hover:underline text-left">{inq.phone}</a>
                              </div>
                            </td>
                            <td className="p-4"><span className={`px-2 py-0.5 rounded border text-[9px] uppercase tracking-wider ${getStatusColor(inq.eventType)}`}>{inq.eventType}</span></td>
                            <td className="p-4 text-[#ede9e0]/70">{inq.eventDate ? formatDate(inq.eventDate) : 'N/A'}</td>
                            <td className="p-4 font-semibold text-[#d4af37]">{inq.budget ? `$${inq.budget.toLocaleString()}` : 'N/A'}</td>
                            <td className="p-4 text-[#ede9e0]/60 max-w-[200px] truncate leading-relaxed" title={inq.message}>{inq.message}</td>
                            <td className="p-4">
                              <select 
                                value={inq.status}
                                onChange={e => updateInquiryStatus(inq._id, e.target.value)}
                                className="bg-[#0c0b09] border border-[#d4af37]/30 text-[10px] rounded px-2.5 py-1 text-[#ede9e0] focus:ring-0 focus:border-[#d4af37] cursor-pointer"
                              >
                                {['New', 'Contacted', 'In Progress', 'Confirmed', 'Completed', 'Rejected'].map(opt => (
                                  <option key={opt} value={opt}>{opt}</option>
                                ))}
                              </select>
                            </td>
                            <td className="p-4 text-right flex justify-end gap-2 pt-5">
                              <button 
                                onClick={() => {
                                  setDetailsModal({
                                    open: true,
                                    title: 'Luxury Inquiry Specification',
                                    content: (
                                      <div className="space-y-6">
                                        <div className="grid grid-cols-2 gap-4 border-b border-[#d4af37]/15 pb-4">
                                          <div>
                                            <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Prospect Client</span>
                                            <p className="font-headline-md text-base text-[#ede9e0]">{inq.name}</p>
                                          </div>
                                          <div>
                                            <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Event Category</span>
                                            <p className="font-semibold text-xs text-[#d4af37] uppercase tracking-wider mt-0.5">{inq.eventType}</p>
                                          </div>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-4 border-b border-[#d4af37]/15 pb-4">
                                          <div>
                                            <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Email Address</span>
                                            <a href={`mailto:${inq.email}`} className="text-xs hover:underline text-[#ede9e0]/80">{inq.email}</a>
                                          </div>
                                          <div>
                                            <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Phone Contact</span>
                                            <a href={`tel:${inq.phone}`} className="text-xs hover:underline text-[#ede9e0]/80">{inq.phone}</a>
                                          </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 border-b border-[#d4af37]/15 pb-4">
                                          <div>
                                            <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Event Date Target</span>
                                            <p className="text-xs font-semibold text-[#ede9e0]">{inq.eventDate ? formatDate(inq.eventDate) : 'N/A'}</p>
                                          </div>
                                          <div>
                                            <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Budget Allocation</span>
                                            <p className="text-xs font-semibold text-[#d4af37]">{inq.budget ? `$${inq.budget.toLocaleString()}` : 'N/A'}</p>
                                          </div>
                                        </div>

                                        <div className="border-b border-[#d4af37]/15 pb-4">
                                          <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Submission Message Target</span>
                                          <p className="bg-black/30 p-3 rounded-lg border border-[#d4af37]/5 italic leading-relaxed text-[#ede9e0]/80 mt-1">{inq.message}</p>
                                        </div>

                                        <div className="flex justify-between items-center">
                                          <div>
                                            <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Submission Date Log</span>
                                            <p className="text-[10px] text-[#ede9e0]/50">{formatFullDate(inq.createdAt)}</p>
                                          </div>
                                          <div>
                                            <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Inbox Status</span>
                                            <span className={`px-2.5 py-0.5 rounded border text-[9px] uppercase font-bold tracking-widest mt-1 block ${getStatusColor(inq.status)}`}>{inq.status}</span>
                                          </div>
                                        </div>
                                      </div>
                                    )
                                  });
                                }} 
                                className="border border-[#d4af37]/35 px-3 py-1.5 rounded text-[9px] font-label-sm uppercase tracking-wider text-[#d4af37] hover:bg-[#d4af37]/10 transition-colors"
                              >
                                View
                              </button>
                              <button 
                                onClick={() => deleteInquiry(inq._id)} 
                                className="border border-red-500/30 px-3 py-1.5 rounded text-[9px] font-label-sm uppercase tracking-wider text-red-400 hover:bg-red-500/10 transition-colors"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ════════ Tab 4: TASKS DELEGATION BOARD ════════ */}
          {activeTab === 'tasks' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center border-b border-[#d4af37]/10 pb-6">
                <div>
                  <h2 className="font-headline-md text-3xl tracking-wide" style={{ fontFamily: 'Bodoni Moda, serif', fontStyle: 'italic' }}>Operations Tasks Delegation</h2>
                  <p className="text-xs text-[#ede9e0]/50 mt-1">Coordinate operations assignments, priority checkups, and task completion trackers.</p>
                </div>
                <button 
                  onClick={() => {
                    setTaskForm({ taskTitle: '', assignedEmployee: '', priority: 'Medium', dueDate: '', status: 'Pending', description: '' });
                    setTaskModal({ open: true, id: null });
                  }} 
                  className="gradient-btn-gold px-5 py-2.5 rounded-sm text-xs font-label-sm uppercase tracking-wider flex items-center gap-2 transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">add_task</span>
                  Delegate Task
                </button>
              </div>

              {/* Tasks Kanban Boards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {['Pending', 'In Progress', 'Completed'].map(statusName => {
                  const items = tasksData?.tasks?.filter(t => t.status === statusName) || [];
                  const columnHeaderBg = statusName === 'Pending' ? 'border-orange-500/40 text-orange-400 bg-orange-500/5' : statusName === 'In Progress' ? 'border-indigo-500/40 text-indigo-400 bg-indigo-500/5' : 'border-emerald-500/40 text-emerald-400 bg-emerald-500/5';
                  return (
                    <div key={statusName} className="flex flex-col gap-4">
                      <div className={`p-4 rounded-lg border flex items-center justify-between font-headline-md uppercase tracking-wider text-xs ${columnHeaderBg}`}>
                        <span>{statusName}</span>
                        <span className="bg-[#d4af37]/20 text-[#d4af37] font-bold px-2 py-0.5 rounded text-[10px]">{items.length}</span>
                      </div>
                      
                      <div className="flex flex-col gap-4 flex-1 min-h-[300px] bg-black/20 rounded-xl p-3 border border-[#d4af37]/5">
                        {!tasksData ? (
                          <p className="text-[10px] text-[#ede9e0]/20 text-center py-10 italic">Syncing...</p>
                        ) : items.length === 0 ? (
                          <p className="text-[10px] text-[#ede9e0]/20 text-center py-10 italic">No tasks listed</p>
                        ) : (
                          items.map(tsk => {
                            let priorityColor = 'text-green-400 bg-green-500/10 border-green-500/20';
                            if (tsk.priority === 'Medium') priorityColor = 'text-blue-400 bg-blue-500/10 border-blue-500/20';
                            else if (tsk.priority === 'High') priorityColor = 'text-orange-400 bg-orange-500/10 border-orange-500/20';
                            else if (tsk.priority === 'Urgent') priorityColor = 'text-red-400 bg-red-500/10 border-red-500/20 animate-pulse';

                            return (
                              <div key={tsk._id} className="glass-card p-5 rounded-lg border border-[#d4af37]/10 flex flex-col justify-between hover:border-[#d4af37]/30 transition-all gap-4">
                                <div>
                                  <div className="flex items-center justify-between gap-2">
                                    <span className={`px-2 py-0.5 rounded border text-[8px] font-bold uppercase tracking-widest ${priorityColor}`}>{tsk.priority} Priority</span>
                                    <span className="text-[9px] text-[#ede9e0]/40 font-bold">{formatDate(tsk.dueDate)}</span>
                                  </div>
                                  <h4 className="font-headline-md text-sm text-[#ede9e0] mt-3">{tsk.taskTitle}</h4>
                                  <p className="text-[10px] text-[#ede9e0]/60 line-clamp-3 mt-1 leading-relaxed">{tsk.description}</p>
                                </div>
                                
                                <div className="border-t border-[#d4af37]/10 pt-3 flex items-center justify-between">
                                  <div className="flex items-center gap-1.5 text-[9px] text-[#ede9e0]/70 font-semibold">
                                    <span className="material-symbols-outlined text-[12px] text-[#d4af37]">person</span>
                                    <span>{tsk.assignedEmployee}</span>
                                  </div>
                                  
                                  <div className="flex items-center gap-1.5">
                                    {tsk.status !== 'Completed' && (
                                      <button 
                                        onClick={() => markTaskComplete(tsk._id)} 
                                        className="w-6 h-6 border border-emerald-500/30 rounded flex items-center justify-center hover:bg-emerald-500/10 transition-colors text-emerald-400" 
                                        title="Complete Task"
                                      >
                                        <span className="material-symbols-outlined text-[14px]">done</span>
                                      </button>
                                    )}
                                    <button 
                                      onClick={() => {
                                        setTaskForm({
                                          taskTitle: tsk.taskTitle,
                                          assignedEmployee: tsk.assignedEmployee,
                                          priority: tsk.priority,
                                          dueDate: tsk.dueDate ? tsk.dueDate.split('T')[0] : '',
                                          status: tsk.status,
                                          description: tsk.description
                                        });
                                        setTaskModal({ open: true, id: tsk._id });
                                      }} 
                                      className="w-6 h-6 border border-[#d4af37]/30 rounded flex items-center justify-center hover:bg-[#d4af37]/10 transition-colors text-[#d4af37]" 
                                      title="Edit"
                                    >
                                      <span className="material-symbols-outlined text-[14px]">edit</span>
                                    </button>
                                    <button 
                                      onClick={() => deleteTask(tsk._id)} 
                                      className="w-6 h-6 border border-red-500/30 rounded flex items-center justify-center hover:bg-red-500/10 transition-colors text-red-400" 
                                      title="Delete"
                                    >
                                      <span className="material-symbols-outlined text-[14px]">delete</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ════════ Tab 5: EMPLOYEES DIRECTORY CRUD ════════ */}
          {activeTab === 'employees' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center border-b border-[#d4af37]/10 pb-6">
                <div>
                  <h2 className="font-headline-md text-3xl tracking-wide" style={{ fontFamily: 'Bodoni Moda, serif', fontStyle: 'italic' }}>Operations Directory</h2>
                  <p className="text-xs text-[#ede9e0]/50 mt-1">Manage concierge planners, production coordinators, and active operations employees.</p>
                </div>
                <button 
                  onClick={() => {
                    setEmployeeForm({ name: '', email: '', designation: '', phone: '', profileImage: '', status: 'Active' });
                    setEmployeeModal({ open: true, id: null });
                  }} 
                  className="gradient-btn-gold px-5 py-2.5 rounded-sm text-xs font-label-sm uppercase tracking-wider flex items-center gap-2 transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">person_add</span>
                  Add Employee
                </button>
              </div>

              {/* Employees Dynamic Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {!employeesData ? (
                  <div className="col-span-3 text-center py-10 text-[#ede9e0]/40 italic">Syncing employee directory...</div>
                ) : employeesData.employees?.length === 0 ? (
                  <div className="col-span-3 text-center py-10 text-[#ede9e0]/40 italic">Operations directory is empty. Add a member above.</div>
                ) : (
                  employeesData.employees?.map(emp => (
                    <div key={emp._id} className="glass-card p-6 rounded-xl border border-[#d4af37]/15 hover:border-[#d4af37]/35 hover:scale-[1.01] transition-all flex flex-col justify-between">
                      <div className="flex gap-4 items-start pb-4 border-b border-[#d4af37]/10">
                        <div className="w-14 h-14 rounded-full border border-[#d4af37]/30 bg-black/40 overflow-hidden shrink-0">
                          <img src={emp.profileImage} className="w-full h-full object-cover" alt={emp.name} />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-headline-md text-base text-[#ede9e0] truncate">{emp.name}</h4>
                          <p className="text-[10px] text-[#d4af37] font-semibold uppercase tracking-widest mt-0.5 truncate">{emp.designation}</p>
                          <span className={`px-2 py-0.5 rounded border text-[8px] font-bold uppercase tracking-widest mt-2 inline-block ${getStatusColor(emp.status)}`}>{emp.status}</span>
                        </div>
                      </div>
                      
                      <div className="py-4 space-y-2 text-xs font-label-sm">
                        <div className="flex items-center gap-2 text-[#ede9e0]/70">
                          <span className="material-symbols-outlined text-sm text-[#d4af37]">mail</span>
                          <a href={`mailto:${emp.email}`} className="hover:underline hover:text-[#d4af37] truncate">{emp.email}</a>
                        </div>
                        <div className="flex items-center gap-2 text-[#ede9e0]/70">
                          <span className="material-symbols-outlined text-sm text-[#d4af37]">phone</span>
                          <a href={`tel:${emp.phone}`} className="hover:underline hover:text-[#d4af37]">{emp.phone || 'No phone'}</a>
                        </div>
                      </div>
                      
                      <div className="flex justify-end gap-3 border-t border-[#d4af37]/10 pt-4">
                        <button 
                          onClick={() => {
                            setEmployeeForm({
                              name: emp.name,
                              email: emp.email,
                              designation: emp.designation,
                              phone: emp.phone,
                              profileImage: emp.profileImage,
                              status: emp.status
                            });
                            setEmployeeModal({ open: true, id: emp._id });
                          }} 
                          className="border border-[#d4af37]/30 px-3.5 py-1.5 rounded text-[9px] font-label-sm uppercase tracking-wider text-[#d4af37] hover:bg-[#d4af37]/10 transition-colors"
                        >
                          Edit Details
                        </button>
                        <button 
                          onClick={() => deleteEmployee(emp._id)} 
                          className="border border-red-500/30 px-3.5 py-1.5 rounded text-[9px] font-label-sm uppercase tracking-wider text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ════════ Tab 6: ANALYTICS VISUALIZATIONS ════════ */}
          {activeTab === 'analytics' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center border-b border-[#d4af37]/10 pb-6">
                <div>
                  <h2 className="font-headline-md text-3xl tracking-wide" style={{ fontFamily: 'Bodoni Moda, serif', fontStyle: 'italic' }}>Analytics &amp; Statistics</h2>
                  <p className="text-xs text-[#ede9e0]/50 mt-1">Exquisite data indicators mapping Monthly Submissions, Event Revenue and Completion Rates.</p>
                </div>
                <button 
                  onClick={() => {
                    mutateAnalytics();
                    showToast('Analytics cache updated.', true);
                  }} 
                  className="w-10 h-10 rounded-full border border-[#d4af37]/20 flex items-center justify-center hover:bg-[#d4af37]/10 transition-colors" 
                  title="Reload Charts"
                >
                  <span className="material-symbols-outlined text-[20px] text-[#d4af37]">sync</span>
                </button>
              </div>

              {/* Aggregates row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 rounded-xl flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                    <span className="material-symbols-outlined text-[24px]">payments</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Aggregated Event Budgets</span>
                    <h4 className="text-xl font-bold font-headline-md text-surface-container-lowest">${(analyticsData?.data?.totalRevenue || 0).toLocaleString()}</h4>
                  </div>
                </div>
                <div className="glass-card p-6 rounded-xl flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                    <span className="material-symbols-outlined text-[24px]">task_alt</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Event Completion Ratio</span>
                    <h4 className="text-xl font-bold font-headline-md text-surface-container-lowest">{analyticsData?.data?.completionRate || 0}%</h4>
                  </div>
                </div>
                <div className="glass-card p-6 rounded-xl flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                    <span className="material-symbols-outlined text-[24px]">confirmation_number</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-[#ede9e0]/40 font-bold block mb-0.5">Aggregate Event Count</span>
                    <h4 className="text-xl font-bold font-headline-md text-surface-container-lowest">{analyticsData?.data?.totalEvents || 0} Scheduled</h4>
                  </div>
                </div>
              </div>

              {/* Charts grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Bar Chart monthly inquiries */}
                <div className="glass-card p-6 rounded-xl space-y-4">
                  <h3 className="font-headline-md text-lg tracking-wider text-[#d4af37]">Client Inquiries Monthly Timeline</h3>
                  <div className="h-64 flex items-end gap-3 pb-2 pt-6">
                    {analyticsData?.data?.monthlyInquiries?.map((item, idx) => {
                      const maxVal = Math.max(...analyticsData.data.monthlyInquiries.map(x => x.inquiries), 4);
                      const percent = Math.round((item.inquiries / maxVal) * 100);
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                          <span className="text-[9px] font-bold text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity select-none mb-1">{item.inquiries}</span>
                          <div className="w-12 bg-gradient-to-t from-[#c5a028] to-[#f5d76e] rounded-sm transition-all duration-1000 flex items-center justify-center shadow-lg border border-[#f5d76e]/20" style={{ height: `${percent}%` }}>
                            <span className="text-[9px] text-[#0c0b09] font-extrabold select-none">{item.inquiries > 0 ? item.inquiries : ''}</span>
                          </div>
                          <span className="text-[9px] text-[#ede9e0]/50 font-bold mt-1 uppercase tracking-wider">{item.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Donut chart Portfolio breaks */}
                <div className="glass-card p-6 rounded-xl space-y-4">
                  <h3 className="font-headline-md text-lg tracking-wider text-[#d4af37]">Showcase Portfolio Breakdown</h3>
                  <div className="h-64 flex items-center justify-center pt-2">
                    {analyticsData?.data?.eventCategories?.reduce((a, b) => a + b.value, 0) === 0 ? (
                      <p className="text-xs text-[#ede9e0]/40 italic py-10">Add showcase events to display metrics.</p>
                    ) : (
                      <div className="flex flex-col md:flex-row items-center gap-8 w-full justify-center">
                        <svg width="180" height="180" viewBox="0 0 32 32" className="rounded-full shadow-2xl border border-[#d4af37]/20 select-none">
                          <circle cx="16" cy="16" r="16" fill="#070605" />
                          {(() => {
                            let accumulatedPercentage = 0;
                            const totalVal = analyticsData?.data?.eventCategories?.reduce((acc, curr) => acc + curr.value, 0) || 1;
                            return analyticsData?.data?.eventCategories?.map((item, idx) => {
                              const percentage = (item.value / totalVal) * 100;
                              const strokeDashOffset = 100 - accumulatedPercentage;
                              accumulatedPercentage += percentage;
                              const colors = ['#ffe088', '#d4af37', '#b7b3a9', '#4d4635'];
                              return (
                                <circle 
                                  key={idx}
                                  cx="16" 
                                  cy="16" 
                                  r="15.91549430918954" 
                                  fill="transparent" 
                                  stroke={colors[idx % colors.length]} 
                                  strokeWidth="1.8" 
                                  strokeDasharray={`${percentage} 100`} 
                                  strokeDashoffset={strokeDashOffset} 
                                />
                              );
                            });
                          })()}
                          <circle cx="16" cy="16" r="11" fill="#0c0b09" />
                          <text x="16" y="16.5" fontFamily="'Bodoni Moda', serif" fontSize="2.4" fill="#d4af37" fontWeight="extrabold" textAnchor="middle" letterSpacing="-0.02em">AURELIAN</text>
                        </svg>
                        
                        <div className="flex flex-col gap-3 font-label-sm text-[10px]">
                          {analyticsData?.data?.eventCategories?.map((item, idx) => {
                            const colors = ['#ffe088', '#d4af37', '#b7b3a9', '#4d4635'];
                            const totalVal = analyticsData?.data?.eventCategories?.reduce((acc, curr) => acc + curr.value, 0) || 1;
                            const percentage = Math.round((item.value / totalVal) * 100);
                            return (
                              <div key={idx} className="flex items-center gap-3">
                                <span className="w-3 h-3 rounded-full block border border-[#f5d76e]/20" style={{ backgroundColor: colors[idx % colors.length] }}></span>
                                <span className="text-[#ede9e0]/60 uppercase tracking-widest font-semibold">{item.name}:</span>
                                <span className="text-[#d4af37] font-extrabold text-xs">{item.value} ({percentage}%)</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ════════ Tab 7: PROFILE SETTINGS ════════ */}
          {activeTab === 'settings' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center border-b border-[#d4af37]/10 pb-6">
                <div>
                  <h2 className="font-headline-md text-3xl tracking-wide" style={{ fontFamily: 'Bodoni Moda, serif', fontStyle: 'italic' }}>Administrative Profile Settings</h2>
                  <p className="text-xs text-[#ede9e0]/50 mt-1">Configure profile email address and change authentication keys.</p>
                </div>
              </div>

              <div className="max-w-2xl glass-card p-8 rounded-xl border border-[#d4af37]/25">
                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Administrator Full Name</label>
                      <input 
                        type="text" 
                        value={profileForm.name}
                        onChange={e => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="E.g. Concierge Admin" 
                        className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-body-md text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                        required 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Email Address</label>
                      <input 
                        type="email" 
                        value={profileForm.email}
                        onChange={e => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="admin@aurelian.com" 
                        className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-body-md text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                        required 
                      />
                    </div>
                  </div>
                  <div className="border-t border-[#d4af37]/10 pt-4 space-y-4">
                    <h4 className="font-headline-md text-sm text-[#d4af37] tracking-wider">Change Password Security (Optional)</h4>
                    <div className="space-y-1">
                      <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">New Password Selection</label>
                      <input 
                        type="password" 
                        value={profileForm.password}
                        onChange={e => setProfileForm(prev => ({ ...prev, password: e.target.value }))}
                        placeholder="Leave empty to keep existing password" 
                        className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-body-md text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                      />
                    </div>
                  </div>
                  <div className="flex justify-end pt-4">
                    <button type="submit" className="gradient-btn-gold px-8 py-3.5 rounded-sm text-xs font-label-sm uppercase tracking-wider">
                      Update Settings
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ══════════════════ MODALS PORTALS CONTAINER ══════════════════ */}

      {/* 1. VIEW DETAILED VIEW RECORD MODAL */}
      {detailsModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="glass-card max-w-lg w-full p-8 rounded-2xl shadow-2xl border border-[#d4af37]/30 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-[#d4af37]/10 pb-4 mb-6">
              <h3 className="font-headline-md text-2xl text-[#d4af37]">{detailsModal.title}</h3>
              <button onClick={() => setDetailsModal({ open: false, title: '', content: null })} className="text-[#ede9e0]/40 hover:text-[#ede9e0] transition-colors">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="text-xs text-[#ede9e0]/80">
              {detailsModal.content}
            </div>
            <div className="flex justify-end gap-4 mt-8 border-t border-[#d4af37]/10 pt-6">
              <button onClick={() => setDetailsModal({ open: false, title: '', content: null })} className="gradient-btn-gold px-6 py-2.5 rounded-sm text-[10px] font-label-sm uppercase tracking-wider">
                Acknowledge
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. EVENT SCHEDULE CREATOR/EDIT MODAL */}
      {eventModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="glass-card max-w-2xl w-full p-8 rounded-2xl shadow-2xl border border-[#d4af37]/30 max-h-[90vh] overflow-y-auto">
            <h3 className="font-headline-md text-2xl text-[#d4af37] mb-6">{eventModal.id ? 'Edit Luxury Event Details' : 'Schedule Luxury Event Portfolio'}</h3>
            <form onSubmit={handleEventFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Event Name</label>
                  <input 
                    type="text" 
                    value={eventForm.eventName}
                    onChange={e => setEventForm(prev => ({ ...prev, eventName: e.target.value }))}
                    placeholder="E.g. Champagne Sky Gala" 
                    className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                    required 
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Prospect Client Name</label>
                  <input 
                    type="text" 
                    value={eventForm.clientName}
                    onChange={e => setEventForm(prev => ({ ...prev, clientName: e.target.value }))}
                    placeholder="E.g. Lord Harrington" 
                    className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                    required 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Showcase Category</label>
                  <select 
                    value={eventForm.eventType}
                    onChange={e => setEventForm(prev => ({ ...prev, eventType: e.target.value }))}
                    className="w-full bg-[#0c0b09] border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                    required
                  >
                    {['Wedding', 'Party', 'Sport', 'Other'].map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Schedule Event Date</label>
                  <input 
                    type="date" 
                    value={eventForm.eventDate}
                    onChange={e => setEventForm(prev => ({ ...prev, eventDate: e.target.value }))}
                    className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                    required 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Venue Location</label>
                  <input 
                    type="text" 
                    value={eventForm.venue}
                    onChange={e => setEventForm(prev => ({ ...prev, venue: e.target.value }))}
                    placeholder="E.g. Imperial Plaza" 
                    className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                    required 
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Event Curation Budget ($)</label>
                  <input 
                    type="number" 
                    value={eventForm.budget}
                    onChange={e => setEventForm(prev => ({ ...prev, budget: e.target.value }))}
                    placeholder="50000" 
                    className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                    required 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Assigned Team Group</label>
                  <input 
                    type="text" 
                    value={eventForm.assignedTeam}
                    onChange={e => setEventForm(prev => ({ ...prev, assignedTeam: e.target.value }))}
                    placeholder="E.g. Aurelian Luxury Team" 
                    className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Planning Status</label>
                  <select 
                    value={eventForm.status}
                    onChange={e => setEventForm(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full bg-[#0c0b09] border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]"
                  >
                    {['Planning', 'Ongoing', 'Completed', 'Cancelled'].map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-8 border-t border-[#d4af37]/10 pt-6">
                <button type="button" onClick={() => setEventModal({ open: false, id: null })} className="border border-[#ede9e0]/30 px-6 py-3 rounded-sm text-[10px] font-label-sm uppercase tracking-wider text-[#ede9e0]/70 hover:bg-[#ede9e0]/10">
                  Cancel
                </button>
                <button type="submit" className="gradient-btn-gold px-8 py-3 rounded-sm text-[10px] font-label-sm uppercase tracking-wider">
                  Confirm Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. TASK DELEGATION CREATOR/EDIT MODAL */}
      {taskModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="glass-card max-w-lg w-full p-8 rounded-2xl shadow-2xl border border-[#d4af37]/30 max-h-[90vh] overflow-y-auto">
            <h3 className="font-headline-md text-2xl text-[#d4af37] mb-6">{taskModal.id ? 'Edit Operations Task' : 'Delegate Operations Task'}</h3>
            <form onSubmit={handleTaskFormSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Task Title</label>
                <input 
                  type="text" 
                  value={taskForm.taskTitle}
                  onChange={e => setTaskForm(prev => ({ ...prev, taskTitle: e.target.value }))}
                  placeholder="E.g. Arrange Champagne Caterer" 
                  className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                  required 
                />
              </div>
              <div className="space-y-1">
                <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Assigned Operations Employee</label>
                <select 
                  value={taskForm.assignedEmployee}
                  onChange={e => setTaskForm(prev => ({ ...prev, assignedEmployee: e.target.value }))}
                  className="w-full bg-[#0c0b09] border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                  required
                >
                  <option value="" disabled>Select active operations member</option>
                  {employeesData?.employees?.filter(emp => emp.status === 'Active')?.map(emp => (
                    <option key={emp._id} value={emp.name}>{emp.name} ({emp.designation})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Priority Level</label>
                  <select 
                    value={taskForm.priority}
                    onChange={e => setTaskForm(prev => ({ ...prev, priority: e.target.value }))}
                    className="w-full bg-[#0c0b09] border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]"
                  >
                    {['Low', 'Medium', 'High', 'Urgent'].map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Target Due Date</label>
                  <input 
                    type="date" 
                    value={taskForm.dueDate}
                    onChange={e => setTaskForm(prev => ({ ...prev, dueDate: e.target.value }))}
                    className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                    required 
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Execution Status</label>
                  <select 
                    value={taskForm.status}
                    onChange={e => setTaskForm(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full bg-[#0c0b09] border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]"
                  >
                    {['Pending', 'In Progress', 'Completed'].map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Curation Specifications</label>
                <textarea 
                  value={taskForm.description}
                  onChange={e => setTaskForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Outline specific operations timelines or notes..." 
                  rows="3" 
                  className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37] resize-none"
                ></textarea>
              </div>

              <div className="flex justify-end gap-4 mt-8 border-t border-[#d4af37]/10 pt-6">
                <button type="button" onClick={() => setTaskModal({ open: false, id: null })} className="border border-[#ede9e0]/30 px-6 py-3 rounded-sm text-[10px] font-label-sm uppercase tracking-wider text-[#ede9e0]/70 hover:bg-[#ede9e0]/10">
                  Cancel
                </button>
                <button type="submit" className="gradient-btn-gold px-8 py-3 rounded-sm text-[10px] font-label-sm uppercase tracking-wider">
                  Confirm Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. EMPLOYEE REGISTRATION CREATOR/EDIT MODAL */}
      {employeeModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="glass-card max-w-lg w-full p-8 rounded-2xl shadow-2xl border border-[#d4af37]/30 max-h-[90vh] overflow-y-auto">
            <h3 className="font-headline-md text-2xl text-[#d4af37] mb-6">{employeeModal.id ? 'Edit Employee Details' : 'Register Operations Employee'}</h3>
            <form onSubmit={handleEmployeeFormSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Employee Full Name</label>
                <input 
                  type="text" 
                  value={employeeForm.name}
                  onChange={e => setEmployeeForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="E.g. Lady Genevieve" 
                  className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                  required 
                />
              </div>
              <div className="space-y-1">
                <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Email Address</label>
                <input 
                  type="email" 
                  value={employeeForm.email}
                  onChange={e => setEmployeeForm(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="genevieve@aurelian.com" 
                  className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                  required 
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Designation / Role</label>
                  <input 
                    type="text" 
                    value={employeeForm.designation}
                    onChange={e => setEmployeeForm(prev => ({ ...prev, designation: e.target.value }))}
                    placeholder="E.g. Floral Curation Specialist" 
                    className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                    required 
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Phone Contact</label>
                  <input 
                    type="tel" 
                    value={employeeForm.phone}
                    onChange={e => setEmployeeForm(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 99999 99999" 
                    className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Employee Profile Photo URL</label>
                  <input 
                    type="text" 
                    value={employeeForm.profileImage}
                    onChange={e => setEmployeeForm(prev => ({ ...prev, profileImage: e.target.value }))}
                    placeholder="https://images.unsplash.com/photo-..." 
                    className="w-full bg-black/40 border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-[10px] uppercase text-[#ede9e0]/60 tracking-wider">Directory Status</label>
                  <select 
                    value={employeeForm.status}
                    onChange={e => setEmployeeForm(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full bg-[#0c0b09] border border-[#d4af37]/20 rounded p-3 text-xs text-[#ede9e0] focus:ring-0 focus:border-[#d4af37]"
                  >
                    {['Active', 'Inactive'].map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-8 border-t border-[#d4af37]/10 pt-6">
                <button type="button" onClick={() => setEmployeeModal({ open: false, id: null })} className="border border-[#ede9e0]/30 px-6 py-3 rounded-sm text-[10px] font-label-sm uppercase tracking-wider text-[#ede9e0]/70 hover:bg-[#ede9e0]/10">
                  Cancel
                </button>
                <button type="submit" className="gradient-btn-gold px-8 py-3 rounded-sm text-[10px] font-label-sm uppercase tracking-wider">
                  Register Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
