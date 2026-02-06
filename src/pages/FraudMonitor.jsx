import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { AlertTriangle, Shield, UserX, Mail, MapPin, ArrowLeft, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FraudMonitor() {
  const navigate = useNavigate();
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

  const { data: trialEvents = [] } = useQuery({
    queryKey: ['trialEvents'],
    queryFn: async () => {
      return await base44.asServiceRole.entities.AnalyticsEvent.filter({
        event_type: 'trial_started'
      });
    },
    enabled: !isLoading && user?.role === 'admin'
  });

  const { data: allUsers = [] } = useQuery({
    queryKey: ['allUsersForFraud'],
    queryFn: async () => {
      return await base44.asServiceRole.entities.User.list();
    },
    enabled: !isLoading && user?.role === 'admin'
  });

  // Fraud detection analysis
  const detectFraudPatterns = () => {
    const patterns = {
      multipleTrialsPerIP: {},
      similarEmails: {},
      disposableEmails: [],
      expiredTrialsStillActive: []
    };

    // Check IP addresses
    trialEvents.forEach(event => {
      const ip = event.metadata?.ip_address;
      if (ip) {
        patterns.multipleTrialsPerIP[ip] = (patterns.multipleTrialsPerIP[ip] || 0) + 1;
      }
    });

    // Check email patterns
    allUsers.forEach(u => {
      const email = u.email;
      const prefix = email.split('@')[0];
      const domain = email.split('@')[1];
      
      // Plus-sign aliases
      if (email.includes('+')) {
        const baseEmail = email.split('+')[0] + '@' + domain;
        patterns.similarEmails[baseEmail] = patterns.similarEmails[baseEmail] || [];
        patterns.similarEmails[baseEmail].push(email);
      }
      
      // Numeric suffixes
      const numMatch = prefix.match(/^([a-z]+)(\d+)$/i);
      if (numMatch) {
        const baseName = numMatch[1];
        patterns.similarEmails[baseName] = patterns.similarEmails[baseName] || [];
        patterns.similarEmails[baseName].push(email);
      }

      // Check for expired trials still active
      const status = u.subscription_status || u.data?.subscription_status;
      const trialEnd = u.trial_end_date || u.data?.trial_end_date;
      if (status === 'trial' && trialEnd) {
        const now = new Date();
        if (now > new Date(trialEnd)) {
          patterns.expiredTrialsStillActive.push({
            email: u.email,
            trialEnd: trialEnd,
            daysOverdue: Math.floor((now - new Date(trialEnd)) / (1000 * 60 * 60 * 24))
          });
        }
      }
    });

    return patterns;
  };

  const handleBlockUser = async (userId) => {
    if (!confirm('Are you sure you want to block this user?')) return;
    
    try {
      await base44.asServiceRole.entities.User.update(userId, {
        subscription_status: 'cancelled',
        disabled: true
      });
      alert('User blocked successfully');
      window.location.reload();
    } catch (error) {
      alert('Failed to block user');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const fraudPatterns = detectFraudPatterns();
  const suspiciousIPs = Object.entries(fraudPatterns.multipleTrialsPerIP).filter(([_, count]) => count >= 2);
  const suspiciousEmailGroups = Object.entries(fraudPatterns.similarEmails).filter(([_, emails]) => emails.length >= 2);

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800">Fraud Monitor</h1>
              <p className="text-xs text-slate-500">Trial Abuse Detection & Prevention</p>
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
        {/* Alert Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-8 h-8 text-red-600" />
              <div className="text-3xl font-bold text-slate-800">{suspiciousIPs.length}</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Suspicious IPs</p>
            <p className="text-xs text-slate-500">2+ trials from same IP</p>
          </div>

          <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-2">
              <Mail className="w-8 h-8 text-amber-600" />
              <div className="text-3xl font-bold text-slate-800">{suspiciousEmailGroups.length}</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Email Groups</p>
            <p className="text-xs text-slate-500">Similar email patterns</p>
          </div>

          <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-8 h-8 text-orange-600" />
              <div className="text-3xl font-bold text-slate-800">{fraudPatterns.expiredTrialsStillActive.length}</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Overdue Trials</p>
            <p className="text-xs text-slate-500">Should have expired</p>
          </div>
        </div>

        {/* Suspicious IPs */}
        {suspiciousIPs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6"
          >
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-red-600" />
              Multiple Trials from Same IP Address
            </h2>
            <div className="space-y-3">
              {suspiciousIPs.map(([ip, count]) => {
                const ipUsers = trialEvents
                  .filter(e => e.metadata?.ip_address === ip)
                  .map(e => e.metadata?.email || e.created_by);
                
                return (
                  <div key={ip} className="p-4 bg-red-50 border-2 border-red-300">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-bold text-sm text-red-900">IP: {ip}</p>
                        <p className="text-xs text-red-700 mb-2">{count} trials started</p>
                        <div className="space-y-1">
                          {ipUsers.map((email, idx) => (
                            <p key={idx} className="text-xs text-slate-700">• {email}</p>
                          ))}
                        </div>
                      </div>
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Similar Email Patterns */}
        {suspiciousEmailGroups.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6"
          >
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-amber-600" />
              Suspicious Email Patterns
            </h2>
            <div className="space-y-3">
              {suspiciousEmailGroups.map(([base, emails]) => {
                const users = allUsers.filter(u => emails.includes(u.email));
                
                return (
                  <div key={base} className="p-4 bg-amber-50 border-2 border-amber-300">
                    <p className="font-bold text-sm text-amber-900 mb-2">Pattern: {base}*</p>
                    <div className="space-y-2">
                      {users.map(u => {
                        const status = u.subscription_status || u.data?.subscription_status;
                        return (
                          <div key={u.id} className="flex items-center justify-between text-xs">
                            <span className="text-slate-700">{u.email}</span>
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 border border-black ${
                                status === 'trial' ? 'bg-sky-400' :
                                status === 'active' ? 'bg-green-400' :
                                'bg-gray-200'
                              }`}>
                                {status || 'none'}
                              </span>
                              <Button
                                onClick={() => handleBlockUser(u.id)}
                                size="sm"
                                variant="outline"
                                className="border-2 border-black h-6 px-2"
                              >
                                <UserX className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Overdue Trials */}
        {fraudPatterns.expiredTrialsStillActive.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              Trials That Should Have Expired
            </h2>
            <div className="space-y-3">
              {fraudPatterns.expiredTrialsStillActive.map((item, idx) => {
                const u = allUsers.find(user => user.email === item.email);
                return (
                  <div key={idx} className="p-4 bg-orange-50 border-2 border-orange-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-sm text-orange-900">{item.email}</p>
                        <p className="text-xs text-orange-700">
                          Trial ended {item.daysOverdue} days ago • End date: {new Date(item.trialEnd).toLocaleDateString()}
                        </p>
                      </div>
                      {u && (
                        <Button
                          onClick={() => handleBlockUser(u.id)}
                          size="sm"
                          className="bg-red-600 hover:bg-red-700 text-white border-2 border-black"
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Expire Now
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* All Clear Message */}
        {suspiciousIPs.length === 0 && suspiciousEmailGroups.length === 0 && fraudPatterns.expiredTrialsStillActive.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-50 border-4 border-green-600 p-8 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="w-16 h-16 bg-green-500 border-2 border-black mx-auto mb-4 flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-green-900 mb-2">All Clear!</h2>
            <p className="text-green-800">No suspicious trial activity detected</p>
          </motion.div>
        )}
      </main>
    </div>
  );
}