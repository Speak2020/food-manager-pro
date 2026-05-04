import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { format, addDays, differenceInDays, parseISO } from 'date-fns';
import { 
  ArrowLeft, Calendar, AlertTriangle, Clock, 
  Plus, Trash2, CheckCircle, XCircle, Wifi, WifiOff
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PullToRefresh from '@/components/mobile/PullToRefresh';
import { 
  useTCSSync, 
  saveTCSBackup, 
  queueTCSOperation, 
  restoreTCSFromBackup 
} from '@/components/utils/tcsTrackerSync';

export default function TCSTracker() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [formData, setFormData] = useState({
    item_name: '',
    prep_date: format(new Date(), 'yyyy-MM-dd'),
    storage_location: '',
    category: 'prepared'
  });

  const { data: tcsItems = [], isLoading } = useQuery({
    queryKey: ['tcsItems'],
    queryFn: async () => {
      try {
        return await base44.entities.TCSFood.list('-prep_date');
      } catch (err) {
        // Fall back to local backup if fetch fails
        console.warn('Failed to fetch TCS items, using backup:', err);
        return restoreTCSFromBackup();
      }
    }
  });

  // Enable offline sync
  useTCSSync(tcsItems);

  // Track online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const createItemMutation = useMutation({
    mutationFn: async (data) => {
      const itemData = {
        ...data,
        last_updated_at: new Date().toISOString()
      };
      if (!navigator.onLine) {
        // Queue offline operation
        queueTCSOperation({ type: 'create', data: itemData });
        return { ...itemData, id: `optimistic-${Date.now()}`, offline: true };
      }
      return base44.entities.TCSFood.create(itemData);
    },
    onMutate: async (newItem) => {
      await queryClient.cancelQueries({ queryKey: ['tcsItems'] });
      const previous = queryClient.getQueryData(['tcsItems']);
      queryClient.setQueryData(['tcsItems'], (old = []) => [
        { ...newItem, id: `optimistic-${Date.now()}` },
        ...old
      ]);
      // Save backup immediately
      saveTCSBackup([
        { ...newItem, id: `optimistic-${Date.now()}` },
        ...(previous || [])
      ]);
      setShowForm(false);
      setFormData({ item_name: '', prep_date: format(new Date(), 'yyyy-MM-dd'), storage_location: '', category: 'prepared' });
      return { previous };
    },
    onError: (_err, _data, context) => {
      if (context?.previous) queryClient.setQueryData(['tcsItems'], context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['tcsItems'] })
  });

  const deleteItemMutation = useMutation({
    mutationFn: async (id) => {
      if (!navigator.onLine) {
        queueTCSOperation({ type: 'delete', id });
        return { id };
      }
      return base44.entities.TCSFood.delete(id);
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['tcsItems'] });
      const previous = queryClient.getQueryData(['tcsItems']);
      const updated = previous?.filter(item => item.id !== id) || [];
      queryClient.setQueryData(['tcsItems'], updated);
      // Backup after deletion
      saveTCSBackup(updated);
      return { previous };
    },
    onError: (_err, _data, context) => {
      if (context?.previous) queryClient.setQueryData(['tcsItems'], context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['tcsItems'] })
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const prepDate = parseISO(formData.prep_date);
    const discardDate = addDays(prepDate, 7);

    createItemMutation.mutate({
      ...formData,
      discard_date: format(discardDate, 'yyyy-MM-dd'),
      last_updated_at: new Date().toISOString()
    });
  };

  const getItemStatus = (discardDate) => {
    const today = new Date();
    const discard = parseISO(discardDate);
    const daysRemaining = differenceInDays(discard, today);

    if (daysRemaining < 0) {
      return { 
        status: 'DISCARD', 
        color: 'bg-red-500', 
        textColor: 'text-white',
        icon: XCircle,
        message: 'EXPIRED - Discard immediately!'
      };
    } else if (daysRemaining === 0) {
      return { 
        status: 'TODAY', 
        color: 'bg-orange-500', 
        textColor: 'text-white',
        icon: AlertTriangle,
        message: 'Last day to use or discard'
      };
    } else if (daysRemaining <= 2) {
      return { 
        status: 'WARNING', 
        color: 'bg-amber-400', 
        textColor: 'text-black',
        icon: Clock,
        message: `${daysRemaining} day${daysRemaining > 1 ? 's' : ''} remaining`
      };
    } else {
      return { 
        status: 'SAFE', 
        color: 'bg-sky-400', 
        textColor: 'text-black',
        icon: CheckCircle,
        message: `${daysRemaining} days remaining`
      };
    }
  };

  const expiredItems = tcsItems.filter(item => {
    const status = getItemStatus(item.discard_date);
    return status.status === 'DISCARD';
  });

  const warningItems = tcsItems.filter(item => {
    const status = getItemStatus(item.discard_date);
    return status.status === 'WARNING' || status.status === 'TODAY';
  });

  const handleRefresh = async () => {
    await queryClient.invalidateQueries({ queryKey: ['tcsItems'] });
  };

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img 
            src="https://images.unsplash.com/photo-1571942676516-bcab84649e44?w=1600&q=80" 
            alt="Food storage"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 py-4 relative z-10">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-xl font-bold text-slate-800">TCS Food Tracker</h1>
                <div className="flex items-center gap-2">
                  <p className="text-sm text-slate-500">7-Day Rule Date Mark Calculator</p>
                  <div className={`flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold ${isOnline ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {isOnline ? (
                      <>
                        <Wifi className="w-3 h-3" />
                        Online
                      </>
                    ) : (
                      <>
                        <WifiOff className="w-3 h-3" />
                        Offline (Auto-saving)
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <Button 
              onClick={() => setShowForm(!showForm)}
              className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </div>
        </div>
      </header>

      <PullToRefresh onRefresh={handleRefresh}>
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Critical Alerts */}
        {expiredItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-6 bg-red-500 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <XCircle className="w-6 h-6 text-black" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">⚠️ DISCARD ALERT</h3>
                <p className="text-white mb-3">
                  {expiredItems.length} item{expiredItems.length > 1 ? 's have' : ' has'} exceeded the 7-day limit and must be discarded immediately!
                </p>
                <div className="space-y-2">
                  {expiredItems.map(item => (
                    <div key={item.id} className="bg-white border-2 border-black p-3 flex items-center justify-between">
                      <span className="font-bold text-black">{item.item_name}</span>
                      <Button
                        size="sm"
                        onClick={() => deleteItemMutation.mutate(item.id)}
                        className="bg-black hover:bg-gray-800 text-white border-2 border-white font-bold"
                      >
                        <Trash2 className="w-3 h-3 mr-2" />
                        Discard
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Warning Items */}
        {warningItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-6 bg-amber-400 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Clock className="w-6 h-6 text-black" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-black mb-2">⏰ Expiring Soon</h3>
                <p className="text-black">
                  {warningItems.length} item{warningItems.length > 1 ? 's are' : ' is'} expiring within 2 days. Use or discard soon!
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Add Item Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
            >
              <h3 className="font-bold text-lg mb-4">Add TCS Food Item</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label className="font-bold">Item Name</Label>
                  <Input
                    value={formData.item_name}
                    onChange={(e) => setFormData({...formData, item_name: e.target.value})}
                    placeholder="e.g., Potato Salad"
                    className="mt-2 border-2 border-black"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="font-bold">Prep/Opened Date</Label>
                    <Input
                      type="date"
                      value={formData.prep_date}
                      onChange={(e) => setFormData({...formData, prep_date: e.target.value})}
                      className="mt-2 border-2 border-black"
                      required
                    />
                  </div>
                  <div>
                    <Label className="font-bold">Discard Date</Label>
                    <Input
                      type="text"
                      value={format(addDays(parseISO(formData.prep_date), 7), 'MMM dd, yyyy')}
                      disabled
                      className="mt-2 border-2 border-black bg-gray-100"
                    />
                  </div>
                </div>

                <div>
                  <Label className="font-bold">Category</Label>
                  <Select value={formData.category} onValueChange={(val) => setFormData({...formData, category: val})}>
                    <SelectTrigger className="mt-2 border-2 border-black">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="prepared">Prepared in-house</SelectItem>
                      <SelectItem value="opened">Opened package</SelectItem>
                      <SelectItem value="cooked">Cooked food</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="font-bold">Storage Location</Label>
                  <Input
                    value={formData.storage_location}
                    onChange={(e) => setFormData({...formData, storage_location: e.target.value})}
                    placeholder="e.g., Walk-in cooler, Shelf 2"
                    className="mt-2 border-2 border-black"
                  />
                </div>

                <div className="flex gap-3">
                  <Button 
                    type="submit"
                    className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                  >
                    Add Item
                  </Button>
                  <Button 
                    type="button"
                    onClick={() => setShowForm(false)}
                    variant="outline"
                    className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Items List */}
        <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-bold text-lg mb-4">Current TCS Food Items</h3>
          
          {tcsItems.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <Calendar className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <p>No TCS food items tracked yet.</p>
              <p className="text-sm">Click "Add Item" to start tracking.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tcsItems.map(item => {
                const status = getItemStatus(item.discard_date);
                const StatusIcon = status.icon;
                
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`${status.color} border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                          <StatusIcon className="w-5 h-5 text-black" />
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-bold text-lg ${status.textColor}`}>{item.item_name}</h4>
                          <div className={`text-sm ${status.textColor} mt-1 space-y-1`}>
                            <p>Prepped: {format(parseISO(item.prep_date), 'MMM dd, yyyy')}</p>
                            <p>Discard: {format(parseISO(item.discard_date), 'MMM dd, yyyy')}</p>
                            {item.storage_location && <p>Location: {item.storage_location}</p>}
                          </div>
                          <div className={`mt-2 font-bold ${status.textColor}`}>
                            {status.message}
                          </div>
                        </div>
                      </div>
                      
                      <Button
                        size="sm"
                        onClick={() => deleteItemMutation.mutate(item.id)}
                        className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
                      >
                        <Trash2 className="w-3 h-3 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-bold text-lg mb-3">The 7-Day Rule</h3>
          <p className="text-slate-700 mb-3">
            Ready-to-eat TCS food prepared in-house can be stored for a maximum of 7 days at 41°F or lower.
          </p>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="font-bold text-[#5B21B6]">•</span>
              <p className="text-sm text-slate-600">Day 1 = Day the food was prepared or opened</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-bold text-[#5B21B6]">•</span>
              <p className="text-sm text-slate-600">Day 7 = Last day the food can be served or sold</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-bold text-[#5B21B6]">•</span>
              <p className="text-sm text-slate-600">After Day 7 = Food MUST be discarded</p>
            </div>
          </div>
        </div>
      </main>
      </PullToRefresh>
    </div>
  );
}