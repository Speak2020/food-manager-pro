import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import {
  Users, ArrowLeft, Search, Crown, Clock, Ban, CheckCircle,
  XCircle, Mail, Calendar, Zap, BookOpen, Trophy, Activity,
  ChevronDown, ChevronUp, Edit2, Save, X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function UserManagement() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [expandedUser, setExpandedUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const userData = await base44.auth.me();
        if (userData.role !== 'admin') {
          navigate(createPageUrl('Home'));
          return;
        }
        setUser(userData);
      } catch (e) {
        navigate(createPageUrl('Landing'));
      } finally {
        setIsLoading(false);
      }
    };
    checkAdmin();
  }, [navigate]);

  const { data: allUsers = [] } = useQuery({
    queryKey: ['allUsers'],
    queryFn: () => base44.asServiceRole.entities.User.list('-created_date'),
    enabled: !isLoading && user?.role === 'admin'
  });

  const { data: allAnalytics = [] } = useQuery({
    queryKey: ['allAnalytics'],
    queryFn: () => base44.asServiceRole.entities.AnalyticsEvent.list('-created_date', 1000),
    enabled: !isLoading && user?.role === 'admin'
  });

  const { data: allProgress = [] } = useQuery({
    queryKey: ['allProgress'],
    queryFn: () => base44.asServiceRole.entities.StudyProgress.list(),
    enabled: !isLoading && user?.role === 'admin'
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ userId, data }) => base44.asServiceRole.entities.User.update(userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allUsers'] });
      setEditingUser(null);
    }
  });

  const handleUpdateSubscription = (userId, newStatus, newPlan) => {
    updateUserMutation.mutate({
      userId,
      data: {
        subscription_status: newStatus,
        subscription_plan: newPlan
      }
    });
  };

  const handleBanUser = (userId, currentlyBanned) => {
    if (!confirm(currentlyBanned ? 'Unban this user?' : 'Ban this user? They will lose all access.')) return;
    
    updateUserMutation.mutate({
      userId,
      data: {
        subscription_status: currentlyBanned ? 'active' : 'cancelled',
        disabled: !currentlyBanned
      }
    });
  };

  // Calculate user stats
  const getUserStats = (userEmail) => {
    const aiQueries = allAnalytics.filter(e => 
      e.created_by === userEmail && e.event_type === 'ai_query'
    ).length;
    
    const lastActivity = allAnalytics
      .filter(e => e.created_by === userEmail)
      .sort((a, b) => new Date(b.created_date) - new Date(a.created_date))[0];
    
    const lessonsCompleted = allProgress.filter(p => 
      p.created_by === userEmail && p.completed
    ).length;

    const todayQueries = allAnalytics.filter(e => 
      e.created_by === userEmail && 
      e.event_type === 'ai_query' &&
      e.created_date?.split('T')[0] === new Date().toISOString().split('T')[0]
    ).length;

    return { aiQueries, lastActivity, lessonsCompleted, todayQueries };
  };

  // Filter users
  const filteredUsers = allUsers
    .filter(u => u.role === 'user')
    .filter(u => {
      if (filterStatus !== 'all') {
        const status = u.subscription_status || u.data?.subscription_status;
        return status === filterStatus;
      }
      return true;
    })
    .filter(u => 
      !searchQuery || 
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
    );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800">User Management</h1>
              <p className="text-xs text-slate-500">Manage subscriptions, access, and user data</p>
            </div>
          </div>
          
          <Button
            onClick={() => navigate(createPageUrl('AdminDashboard'))}
            variant="outline"
            className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            size="sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Admin
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-2 border-black"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48 border-2 border-black">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                <SelectItem value="trial">Trial</SelectItem>
                <SelectItem value="active">Active Paid</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* User List */}
        <div className="space-y-4">
          {filteredUsers.map((u) => {
            const stats = getUserStats(u.email);
            const status = u.subscription_status || u.data?.subscription_status;
            const plan = u.subscription_plan || u.data?.subscription_plan;
            const isExpanded = expandedUser === u.id;
            const isEditing = editingUser === u.id;
            const isBanned = u.disabled || u.data?.disabled;

            const statusConfig = {
              trial: { color: 'bg-sky-400', label: 'Trial' },
              active: { color: 'bg-green-500', label: 'Active' },
              expired: { color: 'bg-orange-500', label: 'Expired' },
              cancelled: { color: 'bg-red-500', label: 'Cancelled' }
            };

            const config = statusConfig[status] || { color: 'bg-gray-400', label: 'None' };

            return (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden ${
                  isBanned ? 'opacity-60' : ''
                }`}
              >
                {/* Main User Row */}
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-[#2E0854] border-2 border-black flex items-center justify-center text-white font-bold">
                        {u.full_name?.[0] || u.email[0].toUpperCase()}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-slate-800 truncate">{u.full_name || 'No Name'}</h3>
                          {isBanned && (
                            <span className="px-2 py-0.5 bg-red-600 text-white text-xs font-bold border border-black">
                              BANNED
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-500 truncate">{u.email}</p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className={`${config.color} text-white px-2 py-0.5 text-xs font-bold border border-black`}>
                            {config.label}
                          </span>
                          {plan && (
                            <span className="bg-[#2E0854] text-white px-2 py-0.5 text-xs font-bold border border-black">
                              {plan.replace('_', ' ').toUpperCase()}
                            </span>
                          )}
                          {stats.todayQueries > 0 && (
                            <span className="bg-purple-400 text-black px-2 py-0.5 text-xs font-bold border border-black">
                              {stats.todayQueries} AI queries today
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => setExpandedUser(isExpanded ? null : u.id)}
                        variant="outline"
                        size="sm"
                        className="border-2 border-black"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="border-t-4 border-black bg-slate-50"
                  >
                    <div className="p-6 space-y-6">
                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div className="bg-white border-2 border-black p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <Zap className="w-4 h-4 text-purple-600" />
                            <span className="text-xs font-bold">AI Queries</span>
                          </div>
                          <p className="text-xl font-bold text-slate-800">{stats.aiQueries}</p>
                          <p className="text-xs text-slate-500">Total used</p>
                        </div>
                        
                        <div className="bg-white border-2 border-black p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <BookOpen className="w-4 h-4 text-teal-600" />
                            <span className="text-xs font-bold">Lessons</span>
                          </div>
                          <p className="text-xl font-bold text-slate-800">{stats.lessonsCompleted}</p>
                          <p className="text-xs text-slate-500">Completed</p>
                        </div>

                        <div className="bg-white border-2 border-black p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <Activity className="w-4 h-4 text-green-600" />
                            <span className="text-xs font-bold">Last Active</span>
                          </div>
                          <p className="text-sm font-bold text-slate-800">
                            {stats.lastActivity 
                              ? new Date(stats.lastActivity.created_date).toLocaleDateString()
                              : 'Never'}
                          </p>
                        </div>

                        <div className="bg-white border-2 border-black p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <Calendar className="w-4 h-4 text-slate-600" />
                            <span className="text-xs font-bold">Joined</span>
                          </div>
                          <p className="text-sm font-bold text-slate-800">
                            {new Date(u.created_date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {/* Subscription Details */}
                      <div className="bg-white border-4 border-black p-4">
                        <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                          <Crown className="w-5 h-5 text-amber-600" />
                          Subscription Management
                        </h3>
                        
                        {isEditing ? (
                          <div className="space-y-3">
                            <div>
                              <label className="text-sm font-bold mb-2 block">Status</label>
                              <Select 
                                defaultValue={status}
                                onValueChange={(val) => setEditingUser({...editingUser, newStatus: val})}
                              >
                                <SelectTrigger className="border-2 border-black">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="trial">Trial</SelectItem>
                                  <SelectItem value="active">Active</SelectItem>
                                  <SelectItem value="expired">Expired</SelectItem>
                                  <SelectItem value="cancelled">Cancelled</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <label className="text-sm font-bold mb-2 block">Plan</label>
                              <Select 
                                defaultValue={plan || 'none'}
                                onValueChange={(val) => setEditingUser({...editingUser, newPlan: val === 'none' ? null : val})}
                              >
                                <SelectTrigger className="border-2 border-black">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="none">No Plan</SelectItem>
                                  <SelectItem value="lifetime">Lifetime Premium</SelectItem>
                                  <SelectItem value="lifetime_basic">Lifetime Basic</SelectItem>
                                  <SelectItem value="monthly">Monthly</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div className="flex gap-2">
                              <Button
                                onClick={() => {
                                  handleUpdateSubscription(
                                    u.id, 
                                    editingUser.newStatus || status,
                                    editingUser.newPlan !== undefined ? editingUser.newPlan : plan
                                  );
                                }}
                                className="flex-1 bg-green-500 hover:bg-green-600 text-white border-2 border-black"
                                size="sm"
                              >
                                <Save className="w-4 h-4 mr-2" />
                                Save
                              </Button>
                              <Button
                                onClick={() => setEditingUser(null)}
                                variant="outline"
                                className="flex-1 border-2 border-black"
                                size="sm"
                              >
                                <X className="w-4 h-4 mr-2" />
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-2 bg-slate-50 border border-slate-300">
                              <span className="text-sm font-medium">Status:</span>
                              <span className={`${config.color} text-white px-2 py-1 text-xs font-bold border border-black`}>
                                {config.label}
                              </span>
                            </div>
                            <div className="flex items-center justify-between p-2 bg-slate-50 border border-slate-300">
                              <span className="text-sm font-medium">Plan:</span>
                              <span className="text-sm font-bold">
                                {plan ? plan.replace('_', ' ').toUpperCase() : 'None'}
                              </span>
                            </div>
                            {u.trial_end_date && (
                              <div className="flex items-center justify-between p-2 bg-slate-50 border border-slate-300">
                                <span className="text-sm font-medium">Trial Ends:</span>
                                <span className="text-sm font-bold">
                                  {new Date(u.trial_end_date).toLocaleDateString()}
                                </span>
                              </div>
                            )}
                            {u.stripe_customer_id && (
                              <div className="flex items-center justify-between p-2 bg-slate-50 border border-slate-300">
                                <span className="text-sm font-medium">Stripe ID:</span>
                                <span className="text-xs font-mono">{u.stripe_customer_id.slice(0, 20)}...</span>
                              </div>
                            )}
                            
                            <Button
                              onClick={() => setEditingUser({ userId: u.id })}
                              variant="outline"
                              className="w-full border-2 border-black mt-3"
                              size="sm"
                            >
                              <Edit2 className="w-4 h-4 mr-2" />
                              Edit Subscription
                            </Button>
                          </div>
                        )}
                      </div>

                      {/* Quick Actions */}
                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          onClick={() => handleBanUser(u.id, isBanned)}
                          variant="outline"
                          className={`border-2 ${isBanned ? 'border-green-600 bg-green-50' : 'border-red-600 bg-red-50'}`}
                        >
                          {isBanned ? (
                            <>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Unban User
                            </>
                          ) : (
                            <>
                              <Ban className="w-4 h-4 mr-2" />
                              Ban User
                            </>
                          )}
                        </Button>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              className="border-2 border-black"
                            >
                              <Activity className="w-4 h-4 mr-2" />
                              View Activity
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto border-4 border-black">
                            <DialogHeader>
                              <DialogTitle>Activity Log - {u.email}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-2">
                              {allAnalytics
                                .filter(e => e.created_by === u.email)
                                .slice(0, 50)
                                .map((event, idx) => (
                                  <div key={idx} className="p-3 bg-slate-50 border-2 border-slate-200">
                                    <div className="flex items-start justify-between">
                                      <div>
                                        <p className="text-sm font-bold text-slate-800">
                                          {event.event_type.replace(/_/g, ' ').toUpperCase()}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                          {new Date(event.created_date).toLocaleString()}
                                        </p>
                                      </div>
                                      {event.metadata && (
                                        <span className="text-xs text-slate-400">
                                          {JSON.stringify(event.metadata).slice(0, 30)}...
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              {allAnalytics.filter(e => e.created_by === u.email).length === 0 && (
                                <p className="text-sm text-slate-500 text-center py-8">No activity recorded</p>
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>

                      {/* Trial Info */}
                      {status === 'trial' && u.trial_end_date && (
                        <div className="bg-sky-50 border-2 border-sky-300 p-4">
                          <p className="text-sm font-bold text-sky-900 mb-2">Trial Information</p>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>
                              <span className="text-slate-600">Started:</span>
                              <p className="font-bold">{new Date(u.trial_start_date).toLocaleDateString()}</p>
                            </div>
                            <div>
                              <span className="text-slate-600">Ends:</span>
                              <p className="font-bold">{new Date(u.trial_end_date).toLocaleDateString()}</p>
                            </div>
                            <div className="col-span-2">
                              <span className="text-slate-600">Days Remaining:</span>
                              <p className="font-bold">
                                {Math.max(0, Math.ceil((new Date(u.trial_end_date) - new Date()) / (1000 * 60 * 60 * 24)))}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}

          {filteredUsers.length === 0 && (
            <div className="bg-white border-4 border-black p-12 text-center">
              <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-500">No users found matching your filters</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}