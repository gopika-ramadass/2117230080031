'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface NotificationContextType {
  readIds: Set<string>;
  markAsRead: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('read_notifications');
    if (saved) {
      try {
        setReadIds(new Set(JSON.parse(saved)));
      } catch (e) {
        console.error('Failed to parse read notifications', e);
      }
    }
  }, []);

  const markAsRead = (id: string) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      localStorage.setItem('read_notifications', JSON.stringify(Array.from(next)));
      return next;
    });
  };

  return (
    <NotificationContext.Provider value={{ readIds, markAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotificationState() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotificationState must be used within a NotificationProvider');
  }
  return context;
}
