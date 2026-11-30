import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  role: 'organizer' | 'member';
  email: string;
  phone?: string;
  isCurrentUser?: boolean;
}

export interface GroupMessage {
  id: string;
  groupId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  attachments?: {
    type: 'photo' | 'location' | 'link';
    url: string;
    label: string;
  }[];
}

export interface Expense {
  id: string;
  groupId: string;
  title: string;
  amount: number;
  paidById: string;
  paidByName: string;
  category: 'stay' | 'transport' | 'food' | 'activities' | 'general';
  splitType: 'equal' | 'custom';
  splitBetween: string[]; // member IDs
  date: string;
  settled: boolean;
}

export interface PollOption {
  id: string;
  text: string;
  votes: string[]; // member IDs who voted
}

export interface Poll {
  id: string;
  groupId: string;
  question: string;
  options: PollOption[];
  createdBy: string;
  createdAt: string;
  status: 'active' | 'closed';
}

export interface PackingItem {
  id: string;
  groupId: string;
  item: string;
  assignedTo: string; // member name or id
  category: 'gear' | 'medical' | 'documents' | 'essentials';
  completed: boolean;
}

export interface Group {
  id: string;
  name: string;
  destination: string;
  destinationSlug?: string;
  coverImage: string;
  startDate: string;
  endDate: string;
  description: string;
  members: GroupMember[];
}

interface GroupState {
  groups: Group[];
  activeGroupId: string;
  messages: GroupMessage[];
  expenses: Expense[];
  polls: Poll[];
  packingItems: PackingItem[];

  // Actions
  setActiveGroup: (id: string) => void;
  createGroup: (group: Omit<Group, 'id'>) => string;
  sendMessage: (groupId: string, text: string, attachments?: GroupMessage['attachments']) => void;
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  settleExpense: (expenseId: string) => void;
  createPoll: (groupId: string, question: string, optionTexts: string[]) => void;
  votePoll: (pollId: string, optionId: string, memberId: string) => void;
  togglePackingItem: (itemId: string) => void;
  addPackingItem: (item: Omit<PackingItem, 'id' | 'completed'>) => void;
}

const DEFAULT_MEMBERS: GroupMember[] = [
  {
    id: 'user_arun',
    name: 'Arun Kumar',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    role: 'organizer',
    email: 'arun@voyage.ai',
    phone: '+91 98401 23456',
    isCurrentUser: true,
  },
  {
    id: 'user_priya',
    name: 'Priya Sundaram',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    role: 'member',
    email: 'priya@gmail.com',
    phone: '+91 98410 87654',
  },
  {
    id: 'user_karthik',
    name: 'Karthik Raja',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    role: 'member',
    email: 'karthik.r@techcorp.in',
    phone: '+91 97909 11223',
  },
  {
    id: 'user_ananya',
    name: 'Ananya Ramesh',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    role: 'member',
    email: 'ananya@design.io',
    phone: '+91 94440 99887',
  },
];

const DEFAULT_GROUPS: Group[] = [
  {
    id: 'grp_nilgiri_expedition',
    name: 'Nilgiri Toy Train & Trekking Crew',
    destination: 'Ooty & Nilgiri Hills',
    destinationSlug: 'ooty',
    coverImage: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg',
    startDate: '2026-11-20',
    endDate: '2026-11-24',
    description: 'Scenic UNESCO Nilgiri Mountain Railway trip, tea tasting at Glenmorgan, Doddabetta sunrise trek, and Avalanche Lake camping.',
    members: DEFAULT_MEMBERS,
  },
  {
    id: 'grp_chettinad_heritage',
    name: 'Chettinad Mansions & Food Trail',
    destination: 'Chettinad & Madurai',
    destinationSlug: 'chettinad',
    coverImage: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F9%2F9d%2FChettinad_Mansion_Kanadukathan.jpg',
    startDate: '2026-12-05',
    endDate: '2026-12-08',
    description: 'Exploring 10,000-window palatial mansions in Kanadukathan, authentic banana leaf feasts, Athangudi handmade tiles, and Meenakshi Amman night ceremonies.',
    members: [DEFAULT_MEMBERS[0], DEFAULT_MEMBERS[1], DEFAULT_MEMBERS[2]],
  },
  {
    id: 'grp_rameshwaram_coastal',
    name: 'Rameshwaram & Ghost Town Roadtrip',
    destination: 'Rameshwaram & Dhanushkodi',
    destinationSlug: 'rameshwaram',
    coverImage: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F3%2F34%2FPamban_Bridge_Rameswaram_Tamil_Nadu_India.jpg',
    startDate: '2026-12-24',
    endDate: '2026-12-28',
    description: 'Crossing the iconic Pamban Sea Bridge, 22 sacred teertham wells, and off-road 4x4 drive to Arichal Munai land end.',
    members: [DEFAULT_MEMBERS[0], DEFAULT_MEMBERS[2], DEFAULT_MEMBERS[3]],
  },
];

const DEFAULT_MESSAGES: GroupMessage[] = [
  {
    id: 'msg_1',
    groupId: 'grp_nilgiri_expedition',
    senderId: 'user_arun',
    senderName: 'Arun Kumar',
    senderAvatar: DEFAULT_MEMBERS[0].avatar,
    text: 'Hey team! I have confirmed our Nilgiri Mountain Railway First Class tickets from Mettupalayam to Ooty! Departing 7:10 AM sharp.',
    timestamp: 'Yesterday at 10:15 AM',
  },
  {
    id: 'msg_2',
    groupId: 'grp_nilgiri_expedition',
    senderId: 'user_priya',
    senderName: 'Priya Sundaram',
    senderAvatar: DEFAULT_MEMBERS[1].avatar,
    text: 'Awesome Arun! That viaduct crossing over the waterfalls is going to be magnificent. I just voted on the breakfast poll too.',
    timestamp: 'Yesterday at 11:30 AM',
  },
  {
    id: 'msg_3',
    groupId: 'grp_nilgiri_expedition',
    senderId: 'user_karthik',
    senderName: 'Karthik Raja',
    senderAvatar: DEFAULT_MEMBERS[2].avatar,
    text: 'I booked the 7-seater Innova Crysta for our local drives around Avalanche and Pykara. Cost is ₹9,200 for 4 days — added it to the split sheet!',
    timestamp: 'Today at 09:20 AM',
  },
  {
    id: 'msg_4',
    groupId: 'grp_nilgiri_expedition',
    senderId: 'user_ananya',
    senderName: 'Ananya Ramesh',
    senderAvatar: DEFAULT_MEMBERS[3].avatar,
    text: 'Brilliant! I will pack the DSLR, extra SD cards, and the first aid kit with altitude relief tablets.',
    timestamp: 'Today at 10:05 AM',
  },
];

const DEFAULT_EXPENSES: Expense[] = [
  {
    id: 'exp_1',
    groupId: 'grp_nilgiri_expedition',
    title: 'Heritage Tea Estate Bungalow (3 Nights)',
    amount: 18600,
    paidById: 'user_arun',
    paidByName: 'Arun Kumar',
    category: 'stay',
    splitType: 'equal',
    splitBetween: ['user_arun', 'user_priya', 'user_karthik', 'user_ananya'],
    date: '2026-11-15',
    settled: false,
  },
  {
    id: 'exp_2',
    groupId: 'grp_nilgiri_expedition',
    title: 'Innova Crysta Rental + Fuel & Tolls',
    amount: 9200,
    paidById: 'user_karthik',
    paidByName: 'Karthik Raja',
    category: 'transport',
    splitType: 'equal',
    splitBetween: ['user_arun', 'user_priya', 'user_karthik', 'user_ananya'],
    date: '2026-11-16',
    settled: false,
  },
  {
    id: 'exp_3',
    groupId: 'grp_nilgiri_expedition',
    title: 'Nilgiri Mountain Railway First Class Tickets',
    amount: 3200,
    paidById: 'user_arun',
    paidByName: 'Arun Kumar',
    category: 'activities',
    splitType: 'equal',
    splitBetween: ['user_arun', 'user_priya', 'user_karthik', 'user_ananya'],
    date: '2026-11-16',
    settled: false,
  },
  {
    id: 'exp_4',
    groupId: 'grp_nilgiri_expedition',
    title: 'Coimbatore Annapoorna Group Breakfast & Snacks',
    amount: 1680,
    paidById: 'user_priya',
    paidByName: 'Priya Sundaram',
    category: 'food',
    splitType: 'equal',
    splitBetween: ['user_arun', 'user_priya', 'user_karthik', 'user_ananya'],
    date: '2026-11-17',
    settled: false,
  },
];

const DEFAULT_POLLS: Poll[] = [
  {
    id: 'poll_1',
    groupId: 'grp_nilgiri_expedition',
    question: 'Which viewpoint should we visit for Friday sunrise photography?',
    createdBy: 'Arun Kumar',
    createdAt: '2026-11-17',
    status: 'active',
    options: [
      { id: 'opt_1', text: 'Doddabetta Peak (Highest point at 2,637 m)', votes: ['user_arun', 'user_ananya'] },
      { id: 'opt_2', text: 'Avalanche Lake Misty Valley View', votes: ['user_priya', 'user_karthik'] },
      { id: 'opt_3', text: 'Needle Rock Viewpoint (Gudalur slope)', votes: [] },
    ],
  },
  {
    id: 'poll_2',
    groupId: 'grp_nilgiri_expedition',
    question: 'Preferred dinner cuisine on Day 2 in Ooty?',
    createdBy: 'Priya Sundaram',
    createdAt: '2026-11-17',
    status: 'active',
    options: [
      { id: 'opt_4', text: 'Traditional Badaga Tribal feast & organic tea', votes: ['user_priya', 'user_arun', 'user_karthik'] },
      { id: 'opt_5', text: 'Heritage British Club colonial roast & pastry', votes: ['user_ananya'] },
    ],
  },
];

const DEFAULT_PACKING: PackingItem[] = [
  { id: 'pk_1', groupId: 'grp_nilgiri_expedition', item: 'DSLR Camera, Zoom Lens & Tripod', assignedTo: 'Ananya Ramesh', category: 'gear', completed: true },
  { id: 'pk_2', groupId: 'grp_nilgiri_expedition', item: 'First Aid Kit, Motion Sickness & Pain Relief', assignedTo: 'Ananya Ramesh', category: 'medical', completed: true },
  { id: 'pk_3', groupId: 'grp_nilgiri_expedition', item: 'Printed Toy Train & Cottage Vouchers', assignedTo: 'Arun Kumar', category: 'documents', completed: true },
  { id: 'pk_4', groupId: 'grp_nilgiri_expedition', item: 'Thermal Fleece Jackets & Rain Ponchos', assignedTo: 'All Members', category: 'essentials', completed: false },
  { id: 'pk_5', groupId: 'grp_nilgiri_expedition', item: 'Portable Bluetooth Speaker & Card Games', assignedTo: 'Karthik Raja', category: 'gear', completed: false },
  { id: 'pk_6', groupId: 'grp_nilgiri_expedition', item: 'Two 20,000mAh Power Banks & Car Chargers', assignedTo: 'Priya Sundaram', category: 'gear', completed: true },
];

export const useGroupStore = create<GroupState>()(
  persist(
    (set, get) => ({
      groups: DEFAULT_GROUPS,
      activeGroupId: DEFAULT_GROUPS[0].id,
      messages: DEFAULT_MESSAGES,
      expenses: DEFAULT_EXPENSES,
      polls: DEFAULT_POLLS,
      packingItems: DEFAULT_PACKING,

      setActiveGroup: (id: string) => set({ activeGroupId: id }),

      createGroup: (newGroupData) => {
        const newId = `grp_${Date.now()}`;
        const newGroup: Group = {
          ...newGroupData,
          id: newId,
        };
        set((state) => ({
          groups: [newGroup, ...state.groups],
          activeGroupId: newId,
        }));
        return newId;
      },

      sendMessage: (groupId, text, attachments) => {
        const activeGroup = get().groups.find((g) => g.id === groupId);
        const currentUser = activeGroup?.members.find((m) => m.isCurrentUser) || DEFAULT_MEMBERS[0];

        const newMessage: GroupMessage = {
          id: `msg_${Date.now()}`,
          groupId,
          senderId: currentUser.id,
          senderName: currentUser.name,
          senderAvatar: currentUser.avatar,
          text,
          timestamp: 'Just now',
          attachments,
        };

        set((state) => ({
          messages: [...state.messages, newMessage],
        }));
      },

      addExpense: (expenseData) => {
        const newExpense: Expense = {
          ...expenseData,
          id: `exp_${Date.now()}`,
        };
        set((state) => ({
          expenses: [newExpense, ...state.expenses],
        }));
      },

      settleExpense: (expenseId) => {
        set((state) => ({
          expenses: state.expenses.map((e) =>
            e.id === expenseId ? { ...e, settled: true } : e
          ),
        }));
      },

      createPoll: (groupId, question, optionTexts) => {
        const newPoll: Poll = {
          id: `poll_${Date.now()}`,
          groupId,
          question,
          createdBy: 'Arun Kumar',
          createdAt: new Date().toISOString().split('T')[0],
          status: 'active',
          options: optionTexts.map((text, i) => ({
            id: `opt_${Date.now()}_${i}`,
            text,
            votes: [],
          })),
        };
        set((state) => ({
          polls: [newPoll, ...state.polls],
        }));
      },

      votePoll: (pollId, optionId, memberId) => {
        set((state) => ({
          polls: state.polls.map((poll) => {
            if (poll.id !== pollId) return poll;
            const updatedOptions = poll.options.map((opt) => {
              // Remove vote if exists in this option
              const hasVoted = opt.votes.includes(memberId);
              if (opt.id === optionId) {
                return {
                  ...opt,
                  votes: hasVoted
                    ? opt.votes.filter((id) => id !== memberId)
                    : [...opt.votes, memberId],
                };
              }
              // Single choice poll: remove vote from other options
              return {
                ...opt,
                votes: opt.votes.filter((id) => id !== memberId),
              };
            });
            return { ...poll, options: updatedOptions };
          }),
        }));
      },

      togglePackingItem: (itemId) => {
        set((state) => ({
          packingItems: state.packingItems.map((item) =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
          ),
        }));
      },

      addPackingItem: (itemData) => {
        const newItem: PackingItem = {
          ...itemData,
          id: `pk_${Date.now()}`,
          completed: false,
        };
        set((state) => ({
          packingItems: [...state.packingItems, newItem],
        }));
      },
    }),
    {
      name: 'voyage_group_store',
    }
  )
);
