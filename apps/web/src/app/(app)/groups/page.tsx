'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, MessageSquare, IndianRupee, Vote, CheckSquare,
  Plus, Send, Sparkles, MapPin, Calendar, CheckCircle2,
  AlertCircle, ShieldCheck, ArrowRight, Share2, Filter,
  TrendingUp, Clock, ChevronDown, Check, X, UserPlus,
  Car, Bed, Utensils, Compass, Luggage, Download, Printer,
  CalendarPlus, FileSpreadsheet
} from 'lucide-react';
import { useGroupStore, Group, GroupMember, Expense, Poll, PackingItem } from '@/store/useGroupStore';
import { toast } from 'sonner';
import { Spatial3DWidget } from '@/components/3d/Spatial3DWidget';

export default function GroupsPage() {
  const {
    groups,
    activeGroupId,
    setActiveGroup,
    createGroup,
    messages,
    sendMessage,
    expenses,
    addExpense,
    settleExpense,
    polls,
    createPoll,
    votePoll,
    packingItems,
    togglePackingItem,
    addPackingItem
  } = useGroupStore();

  const [activeTab, setActiveTab] = React.useState<'chat' | 'expenses' | 'polls' | 'packing'>('chat');
  const [chatInput, setChatInput] = React.useState('');
  const [showCreateGroupModal, setShowCreateGroupModal] = React.useState(false);
  const [showAddExpenseModal, setShowAddExpenseModal] = React.useState(false);
  const [showCreatePollModal, setShowCreatePollModal] = React.useState(false);
  const [showAddPackingModal, setShowAddPackingModal] = React.useState(false);
  const [showInviteModal, setShowInviteModal] = React.useState(false);

  // New Group Form State
  const [newGroupName, setNewGroupName] = React.useState('');
  const [newGroupDestination, setNewGroupDestination] = React.useState('Ooty & Nilgiri Hills');
  const [newGroupStart, setNewGroupStart] = React.useState('2026-12-10');
  const [newGroupEnd, setNewGroupEnd] = React.useState('2026-12-14');
  const [newGroupDesc, setNewGroupDesc] = React.useState('');

  // New Expense Form State
  const [expenseTitle, setExpenseTitle] = React.useState('');
  const [expenseAmount, setExpenseAmount] = React.useState('');
  const [expenseCategory, setExpenseCategory] = React.useState<'stay' | 'transport' | 'food' | 'activities' | 'general'>('food');
  const [expensePaidBy, setExpensePaidBy] = React.useState('');

  // New Poll Form State
  const [pollQuestion, setPollQuestion] = React.useState('');
  const [pollOptions, setPollOptions] = React.useState(['', '']);

  // New Packing Item State
  const [packingName, setPackingName] = React.useState('');
  const [packingCategory, setPackingCategory] = React.useState<'gear' | 'medical' | 'documents' | 'essentials'>('essentials');
  const [packingAssignee, setPackingAssignee] = React.useState('');

  // Filter for expenses
  const [expenseFilter, setExpenseFilter] = React.useState<string>('all');

  const chatScrollRef = React.useRef<HTMLDivElement>(null);

  const activeGroup = groups.find(g => g.id === activeGroupId) || groups[0];
  const groupMessages = messages.filter(m => m.groupId === activeGroup?.id);
  const groupExpenses = expenses.filter(e => e.groupId === activeGroup?.id);
  const groupPolls = polls.filter(p => p.groupId === activeGroup?.id);
  const groupPacking = packingItems.filter(pk => pk.groupId === activeGroup?.id);

  const currentUser = activeGroup?.members.find(m => m.isCurrentUser) || activeGroup?.members[0];

  // Scroll chat to bottom on new message
  React.useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [groupMessages.length, activeTab]);

  // Handle send message
  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || !activeGroup) return;
    sendMessage(activeGroup.id, chatInput.trim());
    setChatInput('');
  };

  // Quick Chat Prompts
  const handleQuickPrompt = (text: string) => {
    if (!activeGroup) return;
    sendMessage(activeGroup.id, text);
  };

  // Expense Calculations
  const totalExpenseAmount = groupExpenses.reduce((sum, e) => sum + e.amount, 0);
  const memberCount = activeGroup?.members.length || 1;
  const userExpensesPaid = groupExpenses
    .filter(e => e.paidById === currentUser?.id)
    .reduce((sum, e) => sum + e.amount, 0);

  // Equal share per member
  const fairSharePerMember = totalExpenseAmount / memberCount;
  const userNetBalance = userExpensesPaid - fairSharePerMember;

  // Calculate Who Owes Who
  const debtMatrix = React.useMemo(() => {
    if (!activeGroup || groupExpenses.length === 0) return [];
    
    // Member balances
    const balances: Record<string, { member: GroupMember; balance: number }> = {};
    activeGroup.members.forEach(m => {
      balances[m.id] = { member: m, balance: 0 };
    });

    groupExpenses.forEach(exp => {
      const splitWith = exp.splitBetween?.length > 0 ? exp.splitBetween : activeGroup.members.map(m => m.id);
      const splitAmount = exp.amount / splitWith.length;
      
      // Payer gets credited
      if (balances[exp.paidById]) {
        balances[exp.paidById].balance += exp.amount;
      }
      
      // Split participants get debited
      splitWith.forEach(mId => {
        if (balances[mId]) {
          balances[mId].balance -= splitAmount;
        }
      });
    });

    // Match creditors and debtors
    const debtors = Object.values(balances).filter(b => b.balance < -1).sort((a, b) => a.balance - b.balance);
    const creditors = Object.values(balances).filter(b => b.balance > 1).sort((a, b) => b.balance - a.balance);

    const settlements: { from: GroupMember; to: GroupMember; amount: number }[] = [];
    let dIdx = 0;
    let cIdx = 0;

    while (dIdx < debtors.length && cIdx < creditors.length) {
      const debtor = debtors[dIdx];
      const creditor = creditors[cIdx];
      const debt = -debtor.balance;
      const credit = creditor.balance;
      const amount = Math.min(debt, credit);

      if (amount > 1) {
        settlements.push({
          from: debtor.member,
          to: creditor.member,
          amount: Math.round(amount)
        });
      }

      debtor.balance += amount;
      creditor.balance -= amount;

      if (Math.abs(debtor.balance) < 1) dIdx++;
      if (creditor.balance < 1) cIdx++;
    }

    return settlements;
  }, [activeGroup, groupExpenses]);

  // Handle Add Expense Submit
  const handleAddExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(expenseAmount);
    if (!expenseTitle.trim() || isNaN(amt) || amt <= 0 || !activeGroup) {
      toast.error('Please enter a valid title and amount');
      return;
    }

    const payer = activeGroup.members.find(m => m.id === expensePaidBy) || currentUser;

    addExpense({
      groupId: activeGroup.id,
      title: expenseTitle.trim(),
      amount: amt,
      paidById: payer.id,
      paidByName: payer.name,
      category: expenseCategory,
      splitType: 'equal',
      splitBetween: activeGroup.members.map(m => m.id),
      date: new Date().toISOString().split('T')[0],
      settled: false,
    });

    toast.success('Expense Added!', {
      description: `₹${amt.toLocaleString()} added for ${expenseTitle} (Split equally).`
    });

    setExpenseTitle('');
    setExpenseAmount('');
    setShowAddExpenseModal(false);
  };

  // Handle Add Poll Submit
  const handleCreatePollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validOptions = pollOptions.filter(o => o.trim().length > 0);
    if (!pollQuestion.trim() || validOptions.length < 2 || !activeGroup) {
      toast.error('Please provide a question and at least 2 options');
      return;
    }

    createPoll(activeGroup.id, pollQuestion.trim(), validOptions);
    toast.success('Poll Created!', { description: 'Team members can now vote live.' });
    setPollQuestion('');
    setPollOptions(['', '']);
    setShowCreatePollModal(false);
  };

  // Handle Add Packing Submit
  const handleAddPackingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!packingName.trim() || !activeGroup) return;

    addPackingItem({
      groupId: activeGroup.id,
      item: packingName.trim(),
      category: packingCategory,
      assignedTo: packingAssignee || currentUser.name,
    });

    toast.success('Packing item added!');
    setPackingName('');
    setShowAddPackingModal(false);
  };

  // Handle Create Group Submit
  const handleCreateGroupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) {
      toast.error('Group title is required');
      return;
    }

    const id = createGroup({
      name: newGroupName.trim(),
      destination: newGroupDestination,
      coverImage: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg',
      startDate: newGroupStart,
      endDate: newGroupEnd,
      description: newGroupDesc.trim() || `Collaborative travel workspace for ${newGroupDestination}`,
      members: [
        {
          id: `user_${Date.now()}`,
          name: 'Arun Kumar',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
          role: 'organizer',
          email: 'arun@voyage.ai',
          isCurrentUser: true,
        }
      ]
    });

    toast.success('Travel Group Created!', { description: `Switched to "${newGroupName}".` });
    setNewGroupName('');
    setNewGroupDesc('');
    setShowCreateGroupModal(false);
  };

  // Download .ICS calendar event for group trip dates
  const handleDownloadIcs = () => {
    if (!activeGroup) return;
    const formatIcsDate = (dateStr: string) => dateStr.replace(/-/g, '');
    const start = formatIcsDate(activeGroup.startDate);
    const end = formatIcsDate(activeGroup.endDate);
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ROAMIQ//TamilNaduTravel//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:group-${activeGroup.id}@roamiq.ai`,
      `DTSTAMP:${formatIcsDate(new Date().toISOString().split('T')[0])}T000000Z`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${activeGroup.name} - ${activeGroup.destination}`,
      `DESCRIPTION:${activeGroup.description}\\nMembers: ${activeGroup.members.map(m => m.name).join(', ')}`,
      `LOCATION:${activeGroup.destination}, India`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${activeGroup.name.replace(/\s+/g, '_')}_itinerary.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Calendar event downloaded (.ics)', {
      description: 'Import into Google Calendar, Apple Calendar, or Outlook.'
    });
  };

  // Export CSV Expense Statement
  const handleExportExpenseReport = () => {
    if (!activeGroup) return;
    const rows: string[][] = [
      ['ROAMIQ - Group Expense Report'],
      ['Group', `"${activeGroup.name}"`],
      ['Destination', `"${activeGroup.destination}"`],
      ['Dates', `${activeGroup.startDate} to ${activeGroup.endDate}`],
      ['Total Spend (INR)', `${totalExpenseAmount}`],
      ['Fair Share Per Member (INR)', `${Math.round(fairSharePerMember)}`],
      [],
      ['--- EXPENSES BREAKDOWN ---'],
      ['Title', 'Category', 'Paid By', 'Amount (INR)', 'Date', 'Status'],
    ];

    groupExpenses.forEach(e => {
      rows.push([
        `"${e.title.replace(/"/g, '""')}"`,
        e.category,
        `"${e.paidByName}"`,
        `${e.amount}`,
        e.date,
        e.settled ? 'Settled' : 'Pending'
      ]);
    });

    rows.push([]);
    rows.push(['--- SETTLEMENTS (WHO OWES WHO) ---']);
    rows.push(['Debtor (Owes)', 'Creditor (Receives)', 'Amount (INR)']);
    if (debtMatrix.length === 0) {
      rows.push(['All balances are settled', '-', '0']);
    } else {
      debtMatrix.forEach(d => {
        rows.push([d.from.name, d.to.name, `${d.amount}`]);
      });
    }

    const csvContent = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${activeGroup.name.replace(/\s+/g, '_')}_expenses.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Expense CSV report exported!');
  };

  const completedPackingCount = groupPacking.filter(pk => pk.completed).length;
  const packingProgressPercent = groupPacking.length > 0 ? Math.round((completedPackingCount / groupPacking.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#F6F8FC] pb-24">
      {/* ─── GROUP TOP BANNER & SELECTOR ─── */}
      <section className="bg-[#060E1F] border-b border-white/10 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url(${activeGroup?.coverImage})` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B16] via-[#0B172E]/95 to-[#0B172E]/80 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>Team Travel Group</span>
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-300 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  {activeGroup?.destination}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-300 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  {activeGroup?.startDate} to {activeGroup?.endDate}
                </span>
              </div>

              {/* Group Selector Dropdown */}
              <div className="flex items-center gap-3">
                <div className="relative inline-block">
                  <select
                    value={activeGroupId}
                    onChange={(e) => setActiveGroup(e.target.value)}
                    className="appearance-none bg-slate-800 hover:bg-slate-750 text-white font-black text-xl sm:text-2xl lg:text-3xl pr-10 pl-3 py-1.5 rounded-2xl border border-slate-700 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-lg tracking-tight"
                  >
                    {groups.map((grp) => (
                      <option key={grp.id} value={grp.id} className="bg-slate-900 text-white text-base font-semibold py-2">
                        {grp.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-5 h-5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
                {activeGroup?.description}
              </p>

              {/* Member Avatars Strip */}
              <div className="flex items-center gap-3 pt-1">
                <div className="flex -space-x-2">
                  {activeGroup?.members.map((m) => (
                    <div
                      key={m.id}
                      className="relative w-8 h-8 rounded-full border-2 border-slate-900 overflow-hidden bg-slate-800 shadow-sm"
                      title={`${m.name} (${m.role})`}
                    >
                      <img src={m.avatar} alt={m.name} className="w-full h-full object-cover" />
                      {m.role === 'organizer' && (
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-amber-400 rounded-full border border-slate-900" />
                      )}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-slate-300 font-medium">
                  {activeGroup?.members.length} team members
                </span>
                <button
                  onClick={() => setShowInviteModal(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-all"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Invite</span>
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3 self-start lg:self-center">
              <button
                onClick={handleDownloadIcs}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                title="Download .ICS Calendar file"
              >
                <CalendarPlus className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Add to Calendar</span>
              </button>

              <button
                onClick={() => setShowCreateGroupModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>New Travel Group</span>
              </button>

              <button
                onClick={() => {
                  if (typeof window !== 'undefined' && navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                    toast.success('Group invite link copied to clipboard!');
                  }
                }}
                className="p-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white transition-colors"
                title="Share group link"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WORKSPACE TABS NAVIGATION ─── */}
      <div className="sticky top-[57px] z-20 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex overflow-x-auto scrollbar-hide">
          {[
            { id: 'chat', label: 'Team Chat', icon: MessageSquare, badge: groupMessages.length },
            { id: 'expenses', label: 'Split the Amount', icon: IndianRupee, badge: `₹${totalExpenseAmount.toLocaleString()}` },
            { id: 'polls', label: 'Destination & Plan Polls', icon: Vote, badge: groupPolls.length },
            { id: 'packing', label: 'Shared Packing & Roles', icon: CheckSquare, badge: `${packingProgressPercent}%` },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`shrink-0 flex items-center gap-2.5 px-6 py-4 text-xs sm:text-sm font-bold transition-all border-b-2 ${
                  isActive
                    ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                  isActive ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── TAB CONTENT ─── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {/* TAB 1: TEAM CHAT */}
        {activeTab === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-xs flex flex-col h-[650px] overflow-hidden">
              {/* Chat Header */}
              <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">{activeGroup?.name} Discussion</h3>
                    <p className="text-xs text-slate-500">{activeGroup?.members.length} members online • Real-time planning</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-600">Active</span>
                </div>
              </div>

              {/* Messages Feed */}
              <div ref={chatScrollRef} className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
                {groupMessages.map((msg) => {
                  const isMe = msg.senderId === currentUser?.id;
                  return (
                    <div key={msg.id} className={`flex items-start gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                      <img
                        src={msg.senderAvatar}
                        alt={msg.senderName}
                        className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5 shadow-xs"
                      />
                      <div className={`max-w-[78%] sm:max-w-[65%] space-y-1 ${isMe ? 'items-end text-right' : ''}`}>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-semibold px-1">
                          <span>{msg.senderName}</span>
                          <span>•</span>
                          <span>{msg.timestamp}</span>
                        </div>
                        <div
                          className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                            isMe
                              ? 'bg-indigo-600 text-white rounded-tr-none'
                              : 'bg-slate-100 text-slate-800 rounded-tl-none'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Suggestion Chips */}
              <div className="px-4 py-2 border-t border-slate-100 bg-slate-50/40 flex items-center gap-2 overflow-x-auto scrollbar-hide shrink-0">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-500" />
                  Suggestions:
                </span>
                {[
                  'Confirmed Toy Train tickets! 🚂',
                  'What time do we meet tomorrow? ⏰',
                  'Added fuel and car expenses to split 💸',
                  'Don\'t forget warm jackets for night! 🧥',
                ].map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickPrompt(prompt)}
                    className="shrink-0 text-xs px-3 py-1 rounded-xl bg-white border border-slate-200 text-slate-600 hover:border-indigo-400 hover:text-indigo-600 font-medium transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Message Composer */}
              <form onSubmit={handleSendMessage} className="p-3 sm:p-4 border-t border-slate-100 bg-white flex items-center gap-2.5 shrink-0">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={`Message ${activeGroup?.name}...`}
                  className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-100 border border-transparent focus:border-indigo-400 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-hidden transition-all"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white shadow-md shadow-indigo-600/20 transition-all active:scale-95 shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Right Column: Group Members & Quick Info */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">Team Members ({activeGroup?.members.length})</h4>
                  <button
                    onClick={() => setShowInviteModal(true)}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Member</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {activeGroup?.members.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                      <div className="flex items-center gap-3">
                        <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-900 text-xs sm:text-sm">{member.name}</span>
                            {member.isCurrentUser && (
                              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.2 rounded">You</span>
                            )}
                          </div>
                          <span className="text-[11px] text-slate-400">{member.email}</span>
                        </div>
                      </div>

                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        member.role === 'organizer'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {member.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Trip Snapshot */}
              <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">Destination</span>
                  <MapPin className="w-4 h-4 text-rose-400" />
                </div>
                <div>
                  <h4 className="text-xl font-black">{activeGroup?.destination}</h4>
                  <p className="text-xs text-white/70 mt-1">Incredible India</p>
                </div>
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/80">
                  <span>Split Spend:</span>
                  <span className="font-black text-amber-400 text-sm">₹{totalExpenseAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SPLIT THE AMOUNT */}
        {activeTab === 'expenses' && (
          <div className="space-y-8">
            {/* Top Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Group Spend</span>
                <div className="text-2xl sm:text-3xl font-black text-slate-900">
                  ₹{totalExpenseAmount.toLocaleString()}
                </div>
                <p className="text-xs text-slate-500">Across {groupExpenses.length} shared expenses</p>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your Fair Share</span>
                <div className="text-2xl sm:text-3xl font-black text-slate-700">
                  ₹{Math.round(fairSharePerMember).toLocaleString()}
                </div>
                <p className="text-xs text-slate-500">Equal 1/{memberCount} split per member</p>
              </div>

              <div className={`rounded-3xl p-6 border shadow-xs space-y-2 ${
                userNetBalance >= 0
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50/70 border-rose-200 text-rose-950'
              }`}>
                <span className="text-xs font-bold uppercase tracking-wider opacity-70">Your Net Balance</span>
                <div className="text-2xl sm:text-3xl font-black flex items-center gap-1">
                  <span>{userNetBalance >= 0 ? '+' : '-'}₹{Math.abs(Math.round(userNetBalance)).toLocaleString()}</span>
                </div>
                <p className="text-xs font-bold">
                  {userNetBalance >= 0 ? '✨ You are owed money overall' : '⚠️ You owe money to team members'}
                </p>
              </div>
            </div>

            {/* Smart Settlement: Who Owes Who */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">Smart Debt Minimizer (Who Owes Who)</h3>
                  <p className="text-xs text-slate-500">Automated settlements to clear balances with fewest transactions</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleExportExpenseReport}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                    title="Export expense report as CSV"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={() => {
                      if (typeof window !== 'undefined') window.print();
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                    title="Print settlement statement"
                  >
                    <Printer className="w-3.5 h-3.5 text-slate-600" />
                    <span>Print Statement</span>
                  </button>
                  <button
                    onClick={() => setShowAddExpenseModal(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02]"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Expense</span>
                  </button>
                </div>
              </div>

              {debtMatrix.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                  <p className="text-sm font-bold text-slate-700">All expenses are balanced!</p>
                  <p className="text-xs text-slate-400">Nobody owes anything right now.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {debtMatrix.map((item, idx) => {
                    const upiId = `${item.to.name.toLowerCase().replace(/[^a-z0-9]/g, '')}@okaxis`;
                    const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(item.to.name)}&am=${item.amount}&cu=INR&tn=${encodeURIComponent(`ROAMIQ ${activeGroup?.name || 'Trip'} Split`)}`;
                    return (
                      <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img src={item.from.avatar} alt={item.from.name} className="w-9 h-9 rounded-full object-cover" />
                            <div>
                              <div className="text-xs font-bold text-slate-900">
                                {item.from.name} {item.from.isCurrentUser ? '(You)' : ''}
                              </div>
                              <span className="text-[11px] text-slate-500">owes</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <ArrowRight className="w-4 h-4 text-slate-400" />
                            <span className="font-black text-sm sm:text-base text-rose-600">
                              ₹{item.amount.toLocaleString('en-IN')}
                            </span>
                            <ArrowRight className="w-4 h-4 text-slate-400" />
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <div className="text-xs font-bold text-slate-900">
                                {item.to.name} {item.to.isCurrentUser ? '(You)' : ''}
                              </div>
                              <span className="text-[11px] text-emerald-600 font-bold">receives</span>
                            </div>
                            <img src={item.to.avatar} alt={item.to.name} className="w-9 h-9 rounded-full object-cover" />
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between">
                          <span className="text-[11px] text-slate-500 font-mono truncate">{upiId}</span>
                          <a
                            href={upiUri}
                            onClick={() => {
                              if (typeof window !== 'undefined' && navigator.clipboard) {
                                navigator.clipboard.writeText(upiUri);
                              }
                              toast.success(`UPI Pay ₹${item.amount.toLocaleString('en-IN')} ready`, {
                                description: `Opening UPI app for ${item.to.name} (UPI link copied).`,
                              });
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors shadow-2xs"
                          >
                            <IndianRupee className="w-3 h-3" />
                            <span>Pay via UPI</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Expenses List */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h3 className="text-lg font-black text-slate-900">All Group Expenses ({groupExpenses.length})</h3>

                <div className="flex items-center gap-2">
                  {['all', 'stay', 'transport', 'food', 'activities'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setExpenseFilter(cat)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold capitalize transition-colors ${
                        expenseFilter === cat
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {groupExpenses
                  .filter(e => expenseFilter === 'all' || e.category === expenseFilter)
                  .map((exp) => (
                    <div key={exp.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600 shrink-0">
                          {exp.category === 'stay' && <Bed className="w-5 h-5" />}
                          {exp.category === 'transport' && <Car className="w-5 h-5" />}
                          {exp.category === 'food' && <Utensils className="w-5 h-5" />}
                          {exp.category === 'activities' && <Compass className="w-5 h-5" />}
                          {exp.category === 'general' && <IndianRupee className="w-5 h-5" />}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{exp.title}</h4>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-1">
                            <span>Paid by <strong className="text-slate-800">{exp.paidByName}</strong></span>
                            <span>•</span>
                            <span>{exp.date}</span>
                            <span>•</span>
                            <span className="capitalize px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">
                              {exp.category}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 self-end sm:self-center">
                        <div className="text-right">
                          <div className="font-black text-slate-900 text-base">₹{exp.amount.toLocaleString()}</div>
                          <span className="text-[11px] text-slate-400">₹{Math.round(exp.amount / memberCount).toLocaleString()}/person</span>
                        </div>

                        {exp.settled ? (
                          <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                            Settled ✓
                          </span>
                        ) : (
                          <button
                            onClick={() => {
                              settleExpense(exp.id);
                              toast.success('Marked as settled!');
                            }}
                            className="px-3 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                          >
                            Mark Settled
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DESTINATION & ACTIVITY POLLS */}
        {activeTab === 'polls' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-slate-900">Destination & Activity Decisions</h3>
                <p className="text-xs text-slate-500">Vote on team choices, sunrise spots, and dinner venues</p>
              </div>

              <button
                onClick={() => setShowCreatePollModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02]"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Poll</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {groupPolls.map((poll) => {
                const totalVotes = poll.options.reduce((sum, o) => sum + o.votes.length, 0);
                const winningOption = [...poll.options].sort((a, b) => b.votes.length - a.votes.length)[0];

                return (
                  <div key={poll.id} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 font-medium mb-2">
                        <span>Created by {poll.createdBy}</span>
                        <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-bold uppercase text-[10px]">
                          {poll.status}
                        </span>
                      </div>
                      <h4 className="font-black text-slate-900 text-base sm:text-lg leading-snug">
                        {poll.question}
                      </h4>
                    </div>

                    {/* Options list */}
                    <div className="space-y-3">
                      {poll.options.map((opt) => {
                        const percent = totalVotes > 0 ? Math.round((opt.votes.length / totalVotes) * 100) : 0;
                        const hasVoted = opt.votes.includes(currentUser?.id || '');
                        const isWinning = totalVotes > 0 && opt.id === winningOption?.id && opt.votes.length > 0;

                        return (
                          <div
                            key={opt.id}
                            onClick={() => votePoll(poll.id, opt.id, currentUser?.id || '')}
                            className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                              hasVoted
                                ? 'border-indigo-600 bg-indigo-50/50'
                                : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                            }`}
                          >
                            {/* Animated Background Progress Bar */}
                            <div
                              className="absolute left-0 top-0 bottom-0 bg-indigo-200/40 pointer-events-none transition-all duration-500"
                              style={{ width: `${percent}%` }}
                            />

                            <div className="relative z-10 flex items-center justify-between gap-3">
                              <div className="flex items-center gap-2.5">
                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                  hasVoted ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'
                                }`}>
                                  {hasVoted && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>
                                <span className="font-bold text-xs sm:text-sm text-slate-900">
                                  {opt.text}
                                </span>
                                {isWinning && (
                                  <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded shrink-0">
                                    👑 Leading
                                  </span>
                                )}
                              </div>

                              <span className="font-mono font-black text-xs sm:text-sm text-slate-700 shrink-0">
                                {percent}% ({opt.votes.length})
                              </span>
                            </div>

                            {/* Voter Avatars */}
                            {opt.votes.length > 0 && (
                              <div className="relative z-10 flex items-center gap-1.5 mt-2.5 pt-2 border-t border-slate-200/60">
                                <div className="flex -space-x-1.5">
                                  {opt.votes.map((voterId) => {
                                    const voter = activeGroup.members.find(m => m.id === voterId);
                                    if (!voter) return null;
                                    return (
                                      <img
                                        key={voterId}
                                        src={voter.avatar}
                                        alt={voter.name}
                                        className="w-5 h-5 rounded-full object-cover border border-white"
                                        title={voter.name}
                                      />
                                    );
                                  })}
                                </div>
                                <span className="text-[10px] text-slate-500 font-medium">voted for this</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-2 flex items-center justify-between text-xs text-slate-400 border-t border-slate-100">
                      <span>Total {totalVotes} votes cast</span>
                      <span className="text-indigo-600 font-bold">Tap any option to vote / switch</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: SHARED PACKING & ROLES */}
        {activeTab === 'packing' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-black text-slate-900">Shared Packing & Responsibility List</h3>
                <p className="text-xs text-slate-500">Coordinate gear, medical kits, and travel documents among members</p>
              </div>

              <button
                onClick={() => setShowAddPackingModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add Item</span>
              </button>
            </div>

            {/* Progress Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs sm:text-sm text-slate-700">Packing Readiness</span>
                <span className="font-mono font-black text-indigo-600 text-sm">
                  {completedPackingCount} of {groupPacking.length} Items Packed ({packingProgressPercent}%)
                </span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${packingProgressPercent}%` }}
                />
              </div>
            </div>

            {/* Packing Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {groupPacking.map((item) => (
                <div
                  key={item.id}
                  onClick={() => togglePackingItem(item.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    item.completed
                      ? 'bg-slate-50 border-slate-200 opacity-60 line-through'
                      : 'bg-white border-slate-200/80 hover:border-indigo-300 shadow-xs'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 ${
                      item.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300'
                    }`}>
                      {item.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <div>
                      <span className={`font-bold text-xs sm:text-sm ${item.completed ? 'text-slate-400' : 'text-slate-900'}`}>
                        {item.item}
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] font-semibold text-slate-500 uppercase">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs shrink-0">
                    {item.assignedTo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ─── MODAL: ADD EXPENSE ─── */}
      <AnimatePresence>
        {showAddExpenseModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-black text-slate-900 text-lg">Add Group Expense</h3>
                <button onClick={() => setShowAddExpenseModal(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddExpenseSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Expense Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ooty Cottage Advance, Fuel, Lunch"
                    value={expenseTitle}
                    onChange={(e) => setExpenseTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Amount (₹)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 4500"
                      value={expenseAmount}
                      onChange={(e) => setExpenseAmount(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                    <select
                      value={expenseCategory}
                      onChange={(e) => setExpenseCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                    >
                      <option value="stay">Stay</option>
                      <option value="transport">Transport</option>
                      <option value="food">Food</option>
                      <option value="activities">Activities</option>
                      <option value="general">General</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Paid By</label>
                  <select
                    value={expensePaidBy || currentUser?.id}
                    onChange={(e) => setExpensePaidBy(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                  >
                    {activeGroup?.members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} {m.isCurrentUser ? '(You)' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
                  ⚡ This expense will be split equally among all {memberCount} members (₹{expenseAmount ? Math.round(parseFloat(expenseAmount) / memberCount).toLocaleString() : 0} per person).
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddExpenseModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md"
                  >
                    Save Expense
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── MODAL: CREATE POLL ─── */}
      <AnimatePresence>
        {showCreatePollModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-black text-slate-900 text-lg">Create Team Poll</h3>
                <button onClick={() => setShowCreatePollModal(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreatePollSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Poll Question</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Which lake should we visit on Saturday?"
                    value={pollQuestion}
                    onChange={(e) => setPollQuestion(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700">Options</label>
                  {pollOptions.map((opt, i) => (
                    <input
                      key={i}
                      type="text"
                      required
                      placeholder={`Option ${i + 1}`}
                      value={opt}
                      onChange={(e) => {
                        const copy = [...pollOptions];
                        copy[i] = e.target.value;
                        setPollOptions(copy);
                      }}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                    />
                  ))}
                  {pollOptions.length < 5 && (
                    <button
                      type="button"
                      onClick={() => setPollOptions([...pollOptions, ''])}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 pt-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Option</span>
                    </button>
                  )}
                </div>

                <div className="pt-3 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowCreatePollModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md"
                  >
                    Launch Poll
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── MODAL: CREATE NEW GROUP ─── */}
      <AnimatePresence>
        {showCreateGroupModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-black text-slate-900 text-lg">Create Travel Group</h3>
                <button onClick={() => setShowCreateGroupModal(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateGroupSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Group Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kodaikanal Pine Forest Gang"
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Destination in India</label>
                  <select
                    value={newGroupDestination}
                    onChange={(e) => setNewGroupDestination(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                  >
                    <option value="Ooty & Nilgiri Hills">Ooty & Nilgiri Hills (Tamil Nadu)</option>
                    <option value="Kodaikanal & Berijam">Kodaikanal & Berijam (Tamil Nadu)</option>
                    <option value="Madurai & Rameshwaram">Madurai & Rameshwaram (Tamil Nadu)</option>
                    <option value="Chettinad & Karaikudi">Chettinad & Karaikudi (Tamil Nadu)</option>
                    <option value="Coimbatore & Valparai">Coimbatore & Valparai (Tamil Nadu)</option>
                    <option value="Yercaud & Shevaroy Hills">Yercaud & Shevaroy Hills (Tamil Nadu)</option>
                    <option value="Thanjavur & Kumbakonam">Thanjavur & Kumbakonam (Tamil Nadu)</option>
                    <option value="Tirunelveli & Courtallam">Tirunelveli & Courtallam (Tamil Nadu)</option>
                    <option value="Munnar & Eravikulam">Munnar & Eravikulam (Kerala)</option>
                    <option value="Alleppey Backwaters">Alleppey Backwaters (Kerala)</option>
                    <option value="Wayanad & Chembra Peak">Wayanad & Chembra Peak (Kerala)</option>
                    <option value="Coorg & Madikeri">Coorg & Madikeri (Karnataka)</option>
                    <option value="Hampi & Vijayanagara">Hampi & Vijayanagara (Karnataka)</option>
                    <option value="Spiti Valley">Spiti Valley (Himachal Pradesh)</option>
                    <option value="Manali & Rohtang">Manali & Rohtang (Himachal Pradesh)</option>
                    <option value="Ladakh & Nubra">Ladakh & Nubra (Ladakh)</option>
                    <option value="Jaisalmer & Thar Desert">Jaisalmer & Thar Desert (Rajasthan)</option>
                    <option value="Udaipur & Lakes">Udaipur & Lakes (Rajasthan)</option>
                    <option value="Goa Beaches">Goa Beaches (Goa)</option>
                    <option value="Meghalaya Living Bridges">Meghalaya Living Bridges (Meghalaya)</option>
                    <option value="Andaman Islands">Andaman Islands (A&N Islands)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={newGroupStart}
                      onChange={(e) => setNewGroupStart(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={newGroupEnd}
                      onChange={(e) => setNewGroupEnd(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Trip Mission / Notes</label>
                  <textarea
                    rows={2}
                    placeholder="Describe what your group will explore..."
                    value={newGroupDesc}
                    onChange={(e) => setNewGroupDesc(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowCreateGroupModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md"
                  >
                    Create Group
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── MODAL: ADD PACKING ITEM ─── */}
      <AnimatePresence>
        {showAddPackingModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-black text-slate-900 text-lg">Add Packing Item</h3>
                <button onClick={() => setShowAddPackingModal(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddPackingSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Item Description</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mosquito Repellent, Ponchos, Camp Stove"
                    value={packingName}
                    onChange={(e) => setPackingName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                    <select
                      value={packingCategory}
                      onChange={(e) => setPackingCategory(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    >
                      <option value="gear">Gear</option>
                      <option value="medical">Medical</option>
                      <option value="documents">Documents</option>
                      <option value="essentials">Essentials</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Assigned To</label>
                    <select
                      value={packingAssignee}
                      onChange={(e) => setPackingAssignee(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    >
                      <option value="">Select Member</option>
                      {activeGroup?.members.map((m) => (
                        <option key={m.id} value={m.name}>
                          {m.name}
                        </option>
                      ))}
                      <option value="All Members">All Members</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddPackingModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md"
                  >
                    Add Item
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── MODAL: INVITE MEMBER ─── */}
      <AnimatePresence>
        {showInviteModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-slate-900 text-lg">Invite Friends to Group</h3>
                <button onClick={() => setShowInviteModal(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-500 mb-4">
                Share this private invite link with your travel buddies to join {activeGroup?.name}.
              </p>

              <div className="p-3 bg-slate-100 rounded-2xl flex items-center justify-between gap-2 border border-slate-200 mb-5">
                <span className="text-xs text-slate-700 font-mono truncate">
                  https://voyage.ai/join?code={activeGroup?.id}
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`https://voyage.ai/join?code=${activeGroup?.id}`);
                    toast.success('Link copied to clipboard!');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 shrink-0"
                >
                  Copy
                </button>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
