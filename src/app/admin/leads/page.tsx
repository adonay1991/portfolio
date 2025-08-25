"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  Mail, 
  Calendar, 
  TrendingUp, 
  Clock,
  Building,
  MessageSquare,
  ChevronRight,
  Filter,
  Search,
  Download,
  RefreshCw
} from "lucide-react";

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string | null;
  status: string;
  score: string | null;
  source: string;
  message?: string;
  createdAt: string;
  lastContactedAt: string | null;
  nextFollowUpAt: string | null;
  activities?: Activity[];
}

interface Activity {
  id: string;
  type: string;
  subject: string;
  description: string;
  createdAt: string;
}

const statusColors = {
  new: "bg-blue-500",
  contacted: "bg-yellow-500",
  qualified: "bg-purple-500",
  proposal: "bg-orange-500",
  negotiation: "bg-pink-500",
  won: "bg-green-500",
  lost: "bg-red-500",
  "re-engaged": "bg-cyan-500",
};

const statusLabels = {
  new: "New",
  contacted: "Contacted",
  qualified: "Qualified",
  proposal: "Proposal Sent",
  negotiation: "Negotiation",
  won: "Won",
  lost: "Lost",
  "re-engaged": "Re-engaged",
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    qualified: 0,
    won: 0,
    conversionRate: 0,
  });

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const response = await fetch("/api/admin/leads");
      const data = await response.json();
      setLeads(data.leads);
      setStats(data.stats);
    } catch (error) {
      console.error("Error fetching leads:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateLeadStatus = async (leadId: string, newStatus: string) => {
    try {
      await fetch(`/api/admin/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      
      // Update local state
      setLeads(leads.map(lead => 
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      ));
      
      if (selectedLead?.id === leadId) {
        setSelectedLead({ ...selectedLead, status: newStatus });
      }
    } catch (error) {
      console.error("Error updating lead:", error);
    }
  };

  const exportLeads = () => {
    const csv = [
      ["Name", "Email", "Company", "Status", "Source", "Created At"],
      ...leads.map(lead => [
        lead.name,
        lead.email,
        lead.company || "",
        lead.status,
        lead.source,
        new Date(lead.createdAt).toLocaleDateString(),
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
  };

  const filteredLeads = leads.filter(lead => {
    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lead.company?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    return matchesStatus && matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <RefreshCw className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  return (
    <main className="bg-[#0A0A0A] min-h-screen">
      <div className="container px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-light text-white mb-2">
              Lead Management
            </h1>
            <p className="text-gray-400">
              Track and manage your sales pipeline
            </p>
          </div>
          <button
            onClick={exportLeads}
            className="flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/40 border border-white/10 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <Users className="w-5 h-5 text-gray-400" />
              <span className="text-xs text-gray-500">Total</span>
            </div>
            <div className="text-2xl font-light text-white">{stats.total}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-black/40 border border-white/10 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-5 h-5 text-blue-400" />
              <span className="text-xs text-gray-500">New</span>
            </div>
            <div className="text-2xl font-light text-white">{stats.new}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-black/40 border border-white/10 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <MessageSquare className="w-5 h-5 text-purple-400" />
              <span className="text-xs text-gray-500">Qualified</span>
            </div>
            <div className="text-2xl font-light text-white">{stats.qualified}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-black/40 border border-white/10 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-xs text-gray-500">Won</span>
            </div>
            <div className="text-2xl font-light text-white">{stats.won}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-black/40 border border-white/10 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              <span className="text-xs text-gray-500">Conversion</span>
            </div>
            <div className="text-2xl font-light text-white">
              {stats.conversionRate.toFixed(1)}%
            </div>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search by name, email or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent"
            >
              <option value="all">All Status</option>
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Leads Table */}
        <div className="bg-black/20 border border-white/10 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-black/40 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLeads.map((lead) => (
                <tr 
                  key={lead.id}
                  className="hover:bg-black/20 transition-colors cursor-pointer"
                  onClick={() => setSelectedLead(lead)}
                >
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-white">
                        {lead.name}
                      </div>
                      <div className="text-sm text-gray-400">
                        {lead.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-300">
                      {lead.company || "-"}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white ${statusColors[lead.status as keyof typeof statusColors]}`}>
                      {statusLabels[lead.status as keyof typeof statusLabels]}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-accent hover:text-accent-light">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Lead Detail Modal */}
        {selectedLead && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#0F0F0F] border border-white/10 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-display font-light text-white mb-2">
                      {selectedLead.name}
                    </h2>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <Mail className="w-4 h-4" />
                      {selectedLead.email}
                      {selectedLead.company && (
                        <>
                          <Building className="w-4 h-4" />
                          {selectedLead.company}
                        </>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedLead(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>

                {/* Status Update */}
                <div className="mb-6">
                  <label className="block text-sm text-gray-400 mb-2">
                    Update Status
                  </label>
                  <select
                    value={selectedLead.status}
                    onChange={(e) => updateLeadStatus(selectedLead.id, e.target.value)}
                    className="w-full px-4 py-2 bg-black/40 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent"
                  >
                    {Object.entries(statusLabels).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                {selectedLead.message && (
                  <div className="mb-6">
                    <h3 className="text-sm font-medium text-gray-400 mb-2">
                      Original Message
                    </h3>
                    <div className="p-4 bg-black/40 border border-white/10 rounded-lg">
                      <p className="text-gray-300 whitespace-pre-wrap">
                        {selectedLead.message}
                      </p>
                    </div>
                  </div>
                )}

                {/* Activity Timeline */}
                {selectedLead.activities && selectedLead.activities.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-4">
                      Activity Timeline
                    </h3>
                    <div className="space-y-4">
                      {selectedLead.activities.map((activity) => (
                        <div
                          key={activity.id}
                          className="flex gap-4 text-sm"
                        >
                          <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                          <div className="flex-1">
                            <div className="text-white font-medium">
                              {activity.subject}
                            </div>
                            <div className="text-gray-400">
                              {activity.description}
                            </div>
                            <div className="text-gray-500 text-xs mt-1">
                              {new Date(activity.createdAt).toLocaleString()}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="mt-6 pt-6 border-t border-white/10 flex gap-3">
                  <button className="px-4 py-2 bg-accent text-black font-medium rounded-lg hover:bg-accent-light transition-colors">
                    Send Email
                  </button>
                  <button className="px-4 py-2 bg-black/40 text-white border border-white/10 rounded-lg hover:bg-black/60 transition-colors">
                    Add Note
                  </button>
                  <button className="px-4 py-2 bg-black/40 text-white border border-white/10 rounded-lg hover:bg-black/60 transition-colors">
                    Schedule Follow-up
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </main>
  );
}