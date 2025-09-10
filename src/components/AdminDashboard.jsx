import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Search, 
  Filter, 
  MoreHorizontal,
  Users,
  MessageSquare,
  HelpCircle,
  Menu,
  Activity,
  TrendingUp,
  Eye,
  EyeOff,
  Save,
  X,
  RefreshCw,
  Settings,
  Download,
  Upload
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dashboardData, setDashboardData] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState([]);
  
  // Modal states
  const [showFaqModal, setShowFaqModal] = useState(false);
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [editingMenu, setEditingMenu] = useState(null);

  // Form states
  const [faqForm, setFaqForm] = useState({
    question: '',
    answer: '',
    category: '',
    keywords: '',
    is_active: true
  });

  const [menuForm, setMenuForm] = useState({
    title: '',
    position: ''
  });

  // API Base URL (you can make this configurable)
  const API_BASE = 'http://localhost:5000/api';

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/admin/dashboard`);
      const data = await response.json();
      setDashboardData(data.dashboard);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch FAQs
  const fetchFAQs = async () => {
    try {
      const response = await fetch(`${API_BASE}/faqs/all`);
      const data = await response.json();
      setFaqs(data.faqs || []);
    } catch (error) {
      console.error('Error fetching FAQs:', error);
    }
  };

  // Fetch Menu Items
  const fetchMenuItems = async () => {
    try {
      const response = await fetch(`${API_BASE}/menu`);
      const data = await response.json();
      setMenuItems(data.menu_items || []);
    } catch (error) {
      console.error('Error fetching menu items:', error);
    }
  };

  // Fetch Categories
  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE}/faqs/categories`);
      const data = await response.json();
      setCategories(data.categories || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  // Create/Update FAQ
  const saveFAQ = async () => {
    try {
      const url = editingFaq 
        ? `${API_BASE}/faqs/${editingFaq.id}`
        : `${API_BASE}/faqs`;
      
      const method = editingFaq ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(faqForm)
      });

      if (response.ok) {
        await fetchFAQs();
        await fetchCategories();
        closeFaqModal();
        alert(editingFaq ? 'FAQ updated successfully!' : 'FAQ created successfully!');
      } else {
        const error = await response.json();
        alert(error.error || 'Error saving FAQ');
      }
    } catch (error) {
      console.error('Error saving FAQ:', error);
      alert('Error saving FAQ');
    }
  };

  // Delete FAQ
  const deleteFAQ = async (id) => {
    if (window.confirm('Are you sure you want to delete this FAQ?')) {
      try {
        const response = await fetch(`${API_BASE}/faqs/${id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          await fetchFAQs();
          alert('FAQ deleted successfully!');
        } else {
          const error = await response.json();
          alert(error.error || 'Error deleting FAQ');
        }
      } catch (error) {
        console.error('Error deleting FAQ:', error);
        alert('Error deleting FAQ');
      }
    }
  };

  // Create/Update Menu Item
  const saveMenuItem = async () => {
    try {
      const url = editingMenu 
        ? `${API_BASE}/menu/${editingMenu.id}`
        : `${API_BASE}/menu`;
      
      const method = editingMenu ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(menuForm)
      });

      if (response.ok) {
        await fetchMenuItems();
        closeMenuModal();
        alert(editingMenu ? 'Menu item updated successfully!' : 'Menu item created successfully!');
      } else {
        const error = await response.json();
        alert(error.error || 'Error saving menu item');
      }
    } catch (error) {
      console.error('Error saving menu item:', error);
      alert('Error saving menu item');
    }
  };

  // Delete Menu Item
  const deleteMenuItem = async (id) => {
    if (window.confirm('Are you sure you want to delete this menu item?')) {
      try {
        const response = await fetch(`${API_BASE}/menu/${id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          await fetchMenuItems();
          alert('Menu item deleted successfully!');
        } else {
          const error = await response.json();
          alert(error.error || 'Error deleting menu item');
        }
      } catch (error) {
        console.error('Error deleting menu item:', error);
        alert('Error deleting menu item');
      }
    }
  };

  // Modal handlers
  const openFaqModal = (faq = null) => {
    setEditingFaq(faq);
    setFaqForm(faq ? {
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
      keywords: faq.keywords,
      is_active: faq.is_active
    } : {
      question: '',
      answer: '',
      category: '',
      keywords: '',
      is_active: true
    });
    setShowFaqModal(true);
  };

  const closeFaqModal = () => {
    setShowFaqModal(false);
    setEditingFaq(null);
    setFaqForm({
      question: '',
      answer: '',
      category: '',
      keywords: '',
      is_active: true
    });
  };

  const openMenuModal = (menu = null) => {
    setEditingMenu(menu);
    setMenuForm(menu ? {
      title: menu.title,
      position: menu.position.toString()
    } : {
      title: '',
      position: ''
    });
    setShowMenuModal(true);
  };

  const closeMenuModal = () => {
    setShowMenuModal(false);
    setEditingMenu(null);
    setMenuForm({
      title: '',
      position: ''
    });
  };

  // Filter FAQs
  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = !searchTerm || 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.keywords.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = !selectedCategory || faq.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Load data on component mount
  useEffect(() => {
    fetchDashboardData();
    fetchFAQs();
    fetchMenuItems();
    fetchCategories();
  }, []);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Banking Chatbot Admin Dashboard</h1>
          <div className="header-actions">
            <button 
              className="btn-secondary"
              onClick={() => {
                fetchDashboardData();
                fetchFAQs();
                fetchMenuItems();
                fetchCategories();
              }}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="dashboard-nav">
        <div className="nav-tabs">
          <button 
            className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <Activity size={16} />
            Dashboard
          </button>
          <button 
            className={`nav-tab ${activeTab === 'faqs' ? 'active' : ''}`}
            onClick={() => setActiveTab('faqs')}
          >
            <HelpCircle size={16} />
            FAQs
          </button>
          <button 
            className={`nav-tab ${activeTab === 'menu' ? 'active' : ''}`}
            onClick={() => setActiveTab('menu')}
          >
            <Menu size={16} />
            Menu Items
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="dashboard-content">
        {activeTab === 'dashboard' && (
          <div className="dashboard-overview">
            {loading ? (
              <div className="loading-state">
                <RefreshCw className="spinning" size={24} />
                Loading dashboard data...
              </div>
            ) : dashboardData ? (
              <>
                {/* Stats Cards */}
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon">
                      <Users size={24} />
                    </div>
                    <div className="stat-content">
                      <h3>{dashboardData.overview.total_sessions}</h3>
                      <p>Total Sessions</p>
                      <span className="stat-change">
                        +{dashboardData.overview.recent_sessions_30d} this month
                      </span>
                    </div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon">
                      <MessageSquare size={24} />
                    </div>
                    <div className="stat-content">
                      <h3>{dashboardData.overview.total_messages}</h3>
                      <p>Total Messages</p>
                      <span className="stat-change">
                        +{dashboardData.overview.recent_messages_30d} this month
                      </span>
                    </div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon">
                      <HelpCircle size={24} />
                    </div>
                    <div className="stat-content">
                      <h3>{dashboardData.overview.active_faqs}</h3>
                      <p>Active FAQs</p>
                      <span className="stat-change">
                        {dashboardData.overview.total_faqs} total
                      </span>
                    </div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon">
                      <Menu size={24} />
                    </div>
                    <div className="stat-content">
                      <h3>{dashboardData.overview.total_menu_items}</h3>
                      <p>Menu Items</p>
                      <span className="stat-change">
                        {dashboardData.overview.active_sessions} active sessions
                      </span>
                    </div>
                  </div>
                </div>

                {/* Charts */}
                <div className="charts-grid">
                  <div className="chart-container">
                    <h3>Popular Services</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={dashboardData.analytics.popular_services}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="service" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#0088FE" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="chart-container">
                    <h3>FAQ Categories</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={dashboardData.analytics.faq_categories}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="count"
                          label={({ category, count }) => `${category}: ${count}`}
                        >
                          {dashboardData.analytics.faq_categories.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="recent-activity">
                  <h3>Recent Activity</h3>
                  <div className="activity-list">
                    {dashboardData.recent_activity.slice(0, 10).map((activity, index) => (
                      <div key={index} className="activity-item">
                        <div className="activity-icon">
                          {activity.type === 'chat_session' && <Users size={16} />}
                        </div>
                        <div className="activity-content">
                          <p>{activity.description}</p>
                          <span className="activity-time">
                            {new Date(activity.timestamp).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <p>No dashboard data available</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'faqs' && (
          <div className="faqs-section">
            {/* FAQ Controls */}
            <div className="section-header">
              <h2>FAQ Management</h2>
              <button 
                className="btn-primary"
                onClick={() => openFaqModal()}
              >
                <Plus size={16} />
                Add FAQ
              </button>
            </div>

            {/* FAQ Filters */}
            <div className="filters-row">
              <div className="search-box">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-filter"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* FAQ List */}
            <div className="faqs-list">
              {filteredFAQs.map(faq => (
                <div key={faq.id} className="faq-card">
                  <div className="faq-header">
                    <div className="faq-category">{faq.category}</div>
                    <div className="faq-actions">
                      <button
                        className="btn-icon"
                        onClick={() => openFaqModal(faq)}
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        className="btn-icon danger"
                        onClick={() => deleteFAQ(faq.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                      <div className={`status-badge ${faq.is_active ? 'active' : 'inactive'}`}>
                        {faq.is_active ? 'Active' : 'Inactive'}
                      </div>
                    </div>
                  </div>
                  <h3>{faq.question}</h3>
                  <p className="faq-answer">{faq.answer.substring(0, 200)}...</p>
                  <div className="faq-meta">
                    <span>Keywords: {faq.keywords}</span>
                    <span>Created: {new Date(faq.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="menu-section">
            {/* Menu Controls */}
            <div className="section-header">
              <h2>Menu Management</h2>
              <button 
                className="btn-primary"
                onClick={() => openMenuModal()}
              >
                <Plus size={16} />
                Add Menu Item
              </button>
            </div>

            {/* Menu List */}
            <div className="menu-list">
              {menuItems.map(item => (
                <div key={item.id} className="menu-card">
                  <div className="menu-position">{item.position}</div>
                  <div className="menu-content">
                    <h3>{item.title}</h3>
                    <p>Created: {new Date(item.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="menu-actions">
                    <button
                      className="btn-icon"
                      onClick={() => openMenuModal(item)}
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      className="btn-icon danger"
                      onClick={() => deleteMenuItem(item.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* FAQ Modal */}
      {showFaqModal && (
        <div className="modal-overlay" onClick={closeFaqModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingFaq ? 'Edit FAQ' : 'Add New FAQ'}</h2>
              <button className="btn-icon" onClick={closeFaqModal}>
                <X size={16} />
              </button>
            </div>
            <div className="modal-content">
              <div className="form-group">
                <label>Question *</label>
                <input
                  type="text"
                  value={faqForm.question}
                  onChange={(e) => setFaqForm({...faqForm, question: e.target.value})}
                  placeholder="Enter the question"
                />
              </div>
              <div className="form-group">
                <label>Answer *</label>
                <textarea
                  rows="6"
                  value={faqForm.answer}
                  onChange={(e) => setFaqForm({...faqForm, answer: e.target.value})}
                  placeholder="Enter the answer"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Category *</label>
                  <input
                    type="text"
                    value={faqForm.category}
                    onChange={(e) => setFaqForm({...faqForm, category: e.target.value})}
                    placeholder="Enter category"
                  />
                </div>
                <div className="form-group">
                  <label>Keywords</label>
                  <input
                    type="text"
                    value={faqForm.keywords}
                    onChange={(e) => setFaqForm({...faqForm, keywords: e.target.value})}
                    placeholder="Enter keywords (comma separated)"
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={faqForm.is_active}
                    onChange={(e) => setFaqForm({...faqForm, is_active: e.target.checked})}
                  />
                  Active
                </label>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={closeFaqModal}>
                Cancel
              </button>
              <button className="btn-primary" onClick={saveFAQ}>
                <Save size={16} />
                {editingFaq ? 'Update' : 'Create'} FAQ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Menu Modal */}
      {showMenuModal && (
        <div className="modal-overlay" onClick={closeMenuModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingMenu ? 'Edit Menu Item' : 'Add New Menu Item'}</h2>
              <button className="btn-icon" onClick={closeMenuModal}>
                <X size={16} />
              </button>
            </div>
            <div className="modal-content">
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={menuForm.title}
                  onChange={(e) => setMenuForm({...menuForm, title: e.target.value})}
                  placeholder="Enter menu item title"
                />
              </div>
              <div className="form-group">
                <label>Position</label>
                <input
                  type="number"
                  value={menuForm.position}
                  onChange={(e) => setMenuForm({...menuForm, position: e.target.value})}
                  placeholder="Enter position (optional)"
                  min="1"
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={closeMenuModal}>
                Cancel
              </button>
              <button className="btn-primary" onClick={saveMenuItem}>
                <Save size={16} />
                {editingMenu ? 'Update' : 'Create'} Menu Item
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .admin-dashboard {
          min-height: 100vh;
          background: #f8fafc;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        /* Header */
        .dashboard-header {
          background: white;
          border-bottom: 1px solid #e2e8f0;
          padding: 1rem 2rem;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
        }

        .header-content h1 {
          font-size: 1.5rem;
          color: #1a202c;
          margin: 0;
        }

        .header-actions {
          display: flex;
          gap: 1rem;
        }

        /* Navigation */
        .dashboard-nav {
          background: white;
          border-bottom: 1px solid #e2e8f0;
          padding: 0 2rem;
        }

        .nav-tabs {
          display: flex;
          max-width: 1200px;
          margin: 0 auto;
        }

        .nav-tab {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 1.5rem;
          border: none;
          background: none;
          color: #64748b;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
        }

        .nav-tab:hover {
          color: #3b82f6;
        }

        .nav-tab.active {
          color: #3b82f6;
          border-bottom-color: #3b82f6;
        }

        /* Main Content */
        .dashboard-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        /* Loading State */
        .loading-state {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4rem;
          color: #64748b;
          gap: 1rem;
        }

        .spinning {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Stats Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          display: flex;
          gap: 1rem;
        }

        .stat-icon {
          background: #3b82f6;
          color: white;
          padding: 1rem;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-content h3 {
          font-size: 2rem;
          color: #1a202c;
          margin: 0 0 0.5rem 0;
        }

        .stat-content p {
          color: #64748b;
          margin: 0 0 0.5rem 0;
        }

        .stat-change {
          font-size: 0.875rem;
          color: #059669;
        }

        /* Charts */
        .charts-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .chart-container {
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .chart-container h3 {
          color: #1a202c;
          margin: 0 0 1rem 0;
        }

        /* Recent Activity */
        .recent-activity {
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .recent-activity h3 {
          color: #1a202c;
          margin: 0 0 1rem 0;
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .activity-item {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .activity-icon {
          background: #f1f5f9;
          color: #64748b;
          padding: 0.5rem;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .activity-content p {
          color: #1a202c;
          margin: 0;
        }

        .activity-time {
          color: #64748b;
          font-size: 0.875rem;
        }

        /* Section Headers */
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .section-header h2 {
          color: #1a202c;
          margin: 0;
        }

        /* Filters */
        .filters-row {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          align-items: center;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 0.5rem 1rem;
          gap: 0.5rem;
          flex: 1;
          max-width: 300px;
        }

        .search-box input {
          border: none;
          outline: none;
          width: 100%;
        }

        .category-filter {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 0.5rem 1rem;
          outline: none;
        }

        /* FAQ Cards */
        .faqs-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .faq-card {
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border-left: 4px solid #3b82f6;
        }

        .faq-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .faq-category {
          background: #eff6ff;
          color: #3b82f6;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .faq-actions {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }

        .status-badge {
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .status-badge.active {
          background: #dcfce7;
          color: #166534;
        }

        .status-badge.inactive {
          background: #fee2e2;
          color: #991b1b;
        }

        .faq-card h3 {
          color: #1a202c;
          margin: 0 0 0.5rem 0;
          font-size: 1.125rem;
        }

        .faq-answer {
          color: #64748b;
          line-height: 1.5;
          margin: 0 0 1rem 0;
        }

        .faq-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.875rem;
          color: #64748b;
        }

        /* Menu Cards */
        .menu-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .menu-card {
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .menu-position {
          background: #3b82f6;
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }

        .menu-content {
          flex: 1;
        }

        .menu-content h3 {
          color: #1a202c;
          margin: 0 0 0.25rem 0;
        }

        .menu-content p {
          color: #64748b;
          margin: 0;
          font-size: 0.875rem;
        }

        .menu-actions {
          display: flex;
          gap: 0.5rem;
        }

        /* Buttons */
        .btn-primary {
          background: #3b82f6;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
          transition: background 0.2s;
        }

        .btn-primary:hover {
          background: #2563eb;
        }

        .btn-secondary {
          background: white;
          color: #64748b;
          border: 1px solid #e2e8f0;
          padding: 0.75rem 1.5rem;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
          transition: all 0.2s;
        }

        .btn-secondary:hover {
          color: #1a202c;
          border-color: #cbd5e1;
        }

        .btn-icon {
          background: none;
          border: none;
          color: #64748b;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .btn-icon:hover {
          background: #f1f5f9;
          color: #1a202c;
        }

        .btn-icon.danger:hover {
          background: #fee2e2;
          color: #dc2626;
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal {
          background: white;
          border-radius: 8px;
          width: 90%;
          max-width: 600px;
          max-height: 80vh;
          overflow-y: auto;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid #e2e8f0;
        }

        .modal-header h2 {
          color: #1a202c;
          margin: 0;
        }

        .modal-content {
          padding: 1.5rem;
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          padding: 1.5rem;
          border-top: 1px solid #e2e8f0;
        }

        /* Form */
        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-group label {
          display: block;
          color: #374151;
          font-weight: 500;
          margin-bottom: 0.5rem;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          padding: 0.75rem;
          outline: none;
          transition: border-color 0.2s;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
          border-color: #3b82f6;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
        }

        .checkbox-label input[type="checkbox"] {
          width: auto;
        }

        /* Empty State */
        .empty-state {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4rem;
          color: #64748b;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .dashboard-content {
            padding: 1rem;
          }

          .header-content {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
          }

          .charts-grid {
            grid-template-columns: 1fr;
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .filters-row {
            flex-direction: column;
            align-items: stretch;
          }

          .search-box {
            max-width: none;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;