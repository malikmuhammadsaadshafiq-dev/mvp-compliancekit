"use client";

import { useState, useEffect, useMemo } from "react";
import { Sidebar } from "@/components/Sidebar";
import { ComplianceCard, ComplianceItem } from "@/components/ComplianceCard";
import { AddItemModal } from "@/components/AddItemModal";
import { Toast } from "@/components/Toast";
import { askAI } from "@/lib/ai";
import { cn, getDaysUntil } from "@/lib/utils";
import { 
  Plus, Search, Filter, Download, Sparkles, CheckCircle2, 
  AlertCircle, Clock, Calendar, Settings2, Moon, Sun, User 
} from "lucide-react";

const initialItems: ComplianceItem[] = [
  {
    id: "1",
    title: "State Dental License Renewal",
    description: "Annual license renewal required by the State Dental Board. Must complete 20 hours of continuing education first.",
    dueDate: "2024-12-15",
    status: "pending",
    category: "Licensing",
    priority: "high",
  },
  {
    id: "2",
    title: "DEA Registration Renewal",
    description: "Renew DEA registration for prescribing controlled substances. Requires updated address and practice information.",
    dueDate: "2024-11-30",
    status: "pending",
    category: "Federal",
    priority: "high",
  },
  {
    id: "3",
    title: "OSHA Bloodborne Pathogen Training",
    description: "Annual training for all staff on bloodborne pathogen standards and exposure control plan updates.",
    dueDate: "2024-10-20",
    status: "completed",
    category: "Training",
    priority: "medium",
  },
  {
    id: "4",
    title: "HIPAA Security Risk Assessment",
    description: "Comprehensive security risk assessment required by HIPAA. Must review patient data access logs and encryption protocols.",
    dueDate: "2024-11-15",
    status: "pending",
    category: "Audit",
    priority: "high",
  },
  {
    id: "5",
    title: "Radiation Safety Inspection",
    description: "Annual inspection of X-ray equipment and radiation safety protocols by certified physicist.",
    dueDate: "2024-12-01",
    status: "pending",
    category: "Inspection",
    priority: "medium",
  },
  {
    id: "6",
    title: "CPR Certification Renewal",
    description: "BLS certification renewal for all clinical staff. Must be American Heart Association approved course.",
    dueDate: "2024-11-10",
    status: "completed",
    category: "Training",
    priority: "medium",
  },
  {
    id: "7",
    title: "Dental Board Continuing Education",
    description: "Complete remaining 8 hours of required CE credits including 2 hours of infection control and 2 hours of California Dental Practice Act.",
    dueDate: "2024-12-31",
    status: "pending",
    category: "Education",
    priority: "low",
  },
  {
    id: "8",
    title: "Infection Control Protocol Review",
    description: "Quarterly review of sterilization logs, spore testing results, and instrument processing protocols.",
    dueDate: "2024-10-25",
    status: "overdue",
    category: "Policy",
    priority: "high",
  },
  {
    id: "9",
    title: "Employee Background Checks",
    description: "Annual background check renewal for all employees with access to patient records and controlled substances.",
    dueDate: "2024-11-05",
    status: "pending",
    category: "HR",
    priority: "medium",
  },
  {
    id: "10",
    title: "Medical Waste Disposal Compliance",
    description: "Review manifest records for biohazard waste disposal. Ensure DOT training certificates are current for staff handling waste.",
    dueDate: "2024-10-30",
    status: "pending",
    category: "Operations",
    priority: "high",
  },
  {
    id: "11",
    title: "Patient Records Backup Verification",
    description: "Monthly verification of automated backup systems for patient records and radiographs. Test restore functionality.",
    dueDate: "2024-11-20",
    status: "pending",
    category: "IT",
    priority: "medium",
  },
  {
    id: "12",
    title: "Emergency Equipment Inspection",
    description: "Monthly check of emergency kit medications, oxygen tank levels, AED functionality, and emergency contact protocols.",
    dueDate: "2024-12-10",
    status: "pending",
    category: "Safety",
    priority: "high",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const [items, setItems] = useState<ComplianceItem[]>(initialItems);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("dueDate");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [userName, setUserName] = useState("Dr. Sarah Chen");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("complianceItems");
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("complianceItems", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) setDarkMode(saved === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode.toString());
    document.documentElement.classList.toggle("light", !darkMode);
  }, [darkMode]);

  useEffect(() => {
    const saved = localStorage.getItem("userName");
    if (saved) setUserName(saved);
  }, []);

  const filteredItems = useMemo(() => {
    let filtered = items.filter(
      (item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.sort((a, b) => {
      if (sortBy === "dueDate") return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      if (sortBy === "priority") {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      if (sortBy === "status") return a.status.localeCompare(b.status);
      return 0;
    });

    return filtered;
  }, [items, searchQuery, sortBy]);

  const stats = useMemo(() => {
    const total = items.length;
    const completed = items.filter((i) => i.status === "completed").length;
    const overdue = items.filter((i) => i.status === "overdue").length;
    const upcoming = items.filter((i) => {
      const days = getDaysUntil(i.dueDate);
      return days >= 0 && days <= 7 && i.status !== "completed";
    }).length;
    return { total, completed, overdue, upcoming, completionRate: total > 0 ? Math.round((completed / total) * 100) : 0 };
  }, [items]);

  const handleAddItem = (data: Omit<ComplianceItem, "id" | "status">) => {
    const newItem: ComplianceItem = {
      ...data,
      id: Date.now().toString(),
      status: "pending",
    };
    setItems([...items, newItem]);
    setIsModalOpen(false);
    setToast({ message: "Compliance item added successfully", type: "success" });
  };

  const handleToggleStatus = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "completed" ? "pending" : "completed" }
          : item
      )
    );
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
    setToast({ message: "Item deleted", type: "success" });
  };

  const handleGenerateAI = async () => {
    setAiLoading(true);
    try {
      const result = await askAI(
        "Generate a list of 3 compliance tasks for a dental office in California that are commonly overlooked. Format as JSON array with title, description, dueDate (2024 dates), category, and priority.",
        "You are a dental compliance expert. Return only valid JSON array."
      );
      
      const jsonMatch = result.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const newItems = JSON.parse(jsonMatch[0]);
        const itemsWithIds = newItems.map((item: any) => ({
          ...item,
          id: Date.now().toString() + Math.random(),
          status: "pending",
        }));
        setItems([...items, ...itemsWithIds]);
        setToast({ message: "AI generated 3 new compliance items", type: "success" });
      }
    } catch {
      setToast({ message: "Failed to generate items", type: "error" });
    } finally {
      setAiLoading(false);
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(items, null, 2);
    navigator.clipboard.writeText(dataStr);
    setToast({ message: "Data copied to clipboard", type: "success" });
  };

  const handleSaveProfile = () => {
    localStorage.setItem("userName", userName);
    setToast({ message: "Profile saved", type: "success" });
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-bg-base">
        <div className="w-56 bg-bg-raised border-r border-border-default" />
        <div className="flex-1 p-8">
          <div className="h-8 w-48 bg-bg-raised rounded skeleton mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-bg-raised rounded-8 skeleton" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-bg-base overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto">
        {activeTab === "home" && (
          <div className="p-6 max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-serif font-bold text-text-primary mb-1">Compliance Calendar</h1>
                <p className="text-sm text-text-secondary">Track licenses, audits, and regulatory deadlines</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleGenerateAI}
                  disabled={aiLoading}
                  className="flex items-center gap-2 h-9 px-4 text-sm font-medium bg-bg-raised border border-border-default hover:border-accent text-text-primary rounded-6 transition-colors disabled:opacity-50"
                >
                  {aiLoading ? (
                    <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Sparkles size={16} className="text-accent" />
                  )}
                  AI Generate
                </button>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 h-9 px-4 text-sm font-medium bg-accent hover:bg-accent-hover text-white rounded-6 transition-colors shadow-lg shadow-accent/25"
                >
                  <Plus size={16} />
                  Add Item
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search compliance items..."
                  className="w-full h-9 pl-9 pr-4 bg-bg-raised border border-border-default rounded-6 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-text-secondary" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-9 px-3 bg-bg-raised border border-border-default rounded-6 text-sm text-text-primary focus:outline-none focus:border-accent cursor-pointer"
                >
                  <option value="dueDate">Sort by Due Date</option>
                  <option value="priority">Sort by Priority</option>
                  <option value="status">Sort by Status</option>
                </select>
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-bg-raised flex items-center justify-center mb-4">
                  <Calendar size={32} className="text-text-tertiary" />
                </div>
                <h3 className="text-lg font-medium text-text-primary mb-2">No compliance items found</h3>
                <p className="text-sm text-text-secondary mb-4 max-w-sm">
                  Get started by adding your first compliance deadline or generate items with AI
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 h-9 px-4 text-sm font-medium bg-accent hover:bg-accent-hover text-white rounded-6 transition-colors"
                >
                  <Plus size={16} />
                  Add your first item
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map((item) => (
                  <ComplianceCard
                    key={item.id}
                    item={item}
                    onToggle={handleToggleStatus}
                    onDelete={handleDeleteItem}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-2xl font-serif font-bold text-text-primary mb-6">Dashboard</h1>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-bg-raised border border-border-default rounded-8 p-4">
                <div className="flex items-center gap-2 text-text-secondary mb-2">
                  <Calendar size={16} />
                  <span className="text-xs font-medium uppercase tracking-wider">Total Items</span>
                </div>
                <p className="text-3xl font-bold text-text-primary font-variant-numeric">{stats.total}</p>
              </div>
              
              <div className="bg-bg-raised border border-border-default rounded-8 p-4">
                <div className="flex items-center gap-2 text-semantic-success mb-2">
                  <CheckCircle2 size={16} />
                  <span className="text-xs font-medium uppercase tracking-wider">Completion Rate</span>
                </div>
                <p className="text-3xl font-bold text-text-primary font-variant-numeric">{stats.completionRate}%</p>
              </div>
              
              <div className="bg-bg-raised border border-border-default rounded-8 p-4">
                <div className="flex items-center gap-2 text-semantic-error mb-2">
                  <AlertCircle size={16} />
                  <span className="text-xs font-medium uppercase tracking-wider">Overdue</span>
                </div>
                <p className="text-3xl font-bold text-text-primary font-variant-numeric">{stats.overdue}</p>
              </div>
              
              <div className="bg-bg-raised border border-border-default rounded-8 p-4">
                <div className="flex items-center gap-2 text-semantic-warning mb-2">
                  <Clock size={16} />
                  <span className="text-xs font-medium uppercase tracking-wider">Due This Week</span>
                </div>
                <p className="text-3xl font-bold text-text-primary font-variant-numeric">{stats.upcoming}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-bg-raised border border-border-default rounded-8 p-4">
                <h3 className="text-sm font-semibold text-text-primary mb-4">Items by Category</h3>
                <div className="space-y-3">
                  {["Licensing", "Training", "Audit", "Inspection", "HR", "Operations"].map((cat) => {
                    const count = items.filter((i) => i.category === cat).length;
                    if (count === 0) return null;
                    return (
                      <div key={cat} className="flex items-center justify-between">
                        <span className="text-sm text-text-secondary">{cat}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-bg-overlay rounded-full overflow-hidden">
                            <div
                              className="h-full bg-accent rounded-full"
                              style={{ width: `${(count / items.length) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-text-primary w-6 text-right">{count}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-bg-raised border border-border-default rounded-8 p-4">
                <h3 className="text-sm font-semibold text-text-primary mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {items
                    .filter((i) => i.status === "completed")
                    .slice(0, 5)
                    .map((item) => (
                      <div key={item.id} className="flex items-center gap-3 text-sm">
                        <CheckCircle2 size={16} className="text-semantic-success flex-shrink-0" />
                        <span className="text-text-secondary truncate">{item.title}</span>
                        <span className="text-text-tertiary text-xs ml-auto">Completed</span>
                      </div>
                    ))}
                  {items.filter((i) => i.status === "completed").length === 0 && (
                    <p className="text-sm text-text-tertiary">No completed items yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-serif font-bold text-text-primary mb-6">Settings</h1>
            
            <div className="space-y-6">
              <div className="bg-bg-raised border border-border-default rounded-8 p-4">
                <div className="flex items-center gap-3 mb-4">
                  <User size={20} className="text-accent" />
                  <h3 className="text-sm font-semibold text-text-primary">Profile</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Display Name</label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full h-9 px-3 bg-bg-base border border-border-default rounded-6 text-sm text-text-primary focus:outline-none focus:border-accent"
                    />
                  </div>
                  <button
                    onClick={handleSaveProfile}
                    className="h-9 px-4 text-sm font-medium bg-accent hover:bg-accent-hover text-white rounded-6 transition-colors"
                  >
                    Save Profile
                  </button>
                </div>
              </div>

              <div className="bg-bg-raised border border-border-default rounded-8 p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon size={20} className="text-accent" /> : <Sun size={20} className="text-accent" />}
                    <h3 className="text-sm font-semibold text-text-primary">Appearance</h3>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      "relative w-11 h-6 rounded-full transition-colors",
                      darkMode ? "bg-accent" : "bg-bg-overlay"
                    )}
                  >
                    <div
                      className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                        darkMode ? "left-6" : "left-1"
                      )}
                    />
                  </button>
                </div>
                <p className="text-sm text-text-secondary">
                  {darkMode ? "Dark mode is enabled" : "Light mode is enabled"}
                </p>
              </div>

              <div className="bg-bg-raised border border-border-default rounded-8 p-4">
                <div className="flex items-center gap-3 mb-4">
                  <Download size={20} className="text-accent" />
                  <h3 className="text-sm font-semibold text-text-primary">Data Export</h3>
                </div>
                <p className="text-sm text-text-secondary mb-4">
                  Export all compliance data as JSON for backup or migration
                </p>
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 h-9 px-4 text-sm font-medium bg-bg-base border border-border-default hover:border-accent text-text-primary rounded-6 transition-colors"
                >
                  <Download size={16} />
                  Export Data
                </button>
              </div>

              <div className="bg-bg-raised/50 border border-border-default rounded-8 p-4">
                <div className="flex items-start gap-3">
                  <Settings2 size={20} className="text-text-tertiary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary mb-1">About ComplianceKit</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      AI-powered compliance calendar generator for small regulated businesses. 
                      Originally inspired by real user requests from dental practice owners on Reddit 
                      seeking affordable alternatives to expensive legal software for tracking 
                      complex compliance deadlines.
                    </p>
                    <p className="text-xs text-text-tertiary mt-3">
                      Inspired by community feedback
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <AddItemModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddItem}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
