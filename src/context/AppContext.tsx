'use client';

import React, { createContext, useContext, useState } from 'react';
import { EventItem, RegistrationRecord, UserRole, TeammateReviewRecord } from '@/types';
import { INITIAL_EVENTS, INITIAL_REGISTRATIONS } from '@/data/mockData';

export interface RegistrationDraft {
  name: string;
  email: string;
  school: string;
  mySkills: string[];
  bio: string;
  desiredSkills: string[];
  linkedinUrl: string;
  portfolioUrl: string;
  cvFileName: string;
  quizAnswers: Record<number, number[]>;
}

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  events: EventItem[];
  addEvent: (newEvent: EventItem) => void;
  registrations: RegistrationRecord[];
  addRegistration: (record: RegistrationRecord) => void;
  draft: RegistrationDraft;
  updateDraft: (partial: Partial<RegistrationDraft>) => void;
  reviews: TeammateReviewRecord[];
  addReview: (review: TeammateReviewRecord) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>('participant');
  const [events, setEvents] = useState<EventItem[]>(INITIAL_EVENTS);
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>(INITIAL_REGISTRATIONS);
  const [reviews, setReviews] = useState<TeammateReviewRecord[]>([]);
  const [draft, setDraft] = useState<RegistrationDraft>({
    name: '張員瑛',
    email: 'yuaningchang@mail.com',
    school: '國立政治大學',
    mySkills: ['UI／UX 設計', '產品企劃'],
    bio: '',
    desiredSkills: ['前端開發', '後端開發'],
    linkedinUrl: '',
    portfolioUrl: '',
    cvFileName: '',
    quizAnswers: {},
  });

  const addEvent = (newEvent: EventItem) => {
    setEvents((prev) => [newEvent, ...prev]);
  };

  const addRegistration = (record: RegistrationRecord) => {
    setRegistrations((prev) => [record, ...prev]);
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === record.eventId ? { ...ev, registeredCount: ev.registeredCount + 1 } : ev
      )
    );
  };

  const updateDraft = (partial: Partial<RegistrationDraft>) => {
    setDraft((prev) => ({ ...prev, ...partial }));
  };

  const addReview = (review: TeammateReviewRecord) => {
    setReviews((prev) => [review, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        events,
        addEvent,
        registrations,
        addRegistration,
        draft,
        updateDraft,
        reviews,
        addReview,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}