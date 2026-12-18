import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const BookmarkContext = createContext();

export const BookmarkProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [bookmarks, setBookmarks] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());

  useEffect(() => {
    if (isAuthenticated) {
      fetchBookmarks();
    } else {
      // Local storage fallback for guest bookmarks
      const saved = localStorage.getItem('heritage360_guest_bookmarks');
      if (saved) {
        try {
          const ids = JSON.parse(saved);
          setBookmarkedIds(new Set(ids));
        } catch {
          // ignore
        }
      }
    }
  }, [isAuthenticated]);

  const fetchBookmarks = async () => {
    try {
      const res = await api.get('/bookmarks');
      if (res.data?.bookmarks) {
        setBookmarks(res.data.bookmarks);
        const ids = new Set(res.data.bookmarks.map((b) => b._id || b.id));
        setBookmarkedIds(ids);
      }
    } catch {
      // ignore
    }
  };

  const toggleBookmark = async (heritageRecord) => {
    const recordId = heritageRecord._id || heritageRecord.id;
    const exists = bookmarkedIds.has(recordId);

    if (isAuthenticated) {
      try {
        if (exists) {
          await api.delete(`/bookmarks/${recordId}`);
          setBookmarkedIds((prev) => {
            const next = new Set(prev);
            next.delete(recordId);
            return next;
          });
          setBookmarks((prev) => prev.filter((b) => (b._id || b.id) !== recordId));
        } else {
          await api.post('/bookmarks', { heritageRecordId: recordId });
          setBookmarkedIds((prev) => new Set([...prev, recordId]));
          setBookmarks((prev) => [heritageRecord, ...prev]);
        }
      } catch (err) {
        console.error('Bookmark toggle error:', err);
      }
    } else {
      // Local guest fallback
      setBookmarkedIds((prev) => {
        const next = new Set(prev);
        if (exists) {
          next.delete(recordId);
        } else {
          next.add(recordId);
        }
        localStorage.setItem('heritage360_guest_bookmarks', JSON.stringify([...next]));
        return next;
      });
    }
  };

  const isBookmarked = (recordId) => {
    return bookmarkedIds.has(recordId);
  };

  return (
    <BookmarkContext.Provider
      value={{
        bookmarks,
        bookmarkCount: bookmarkedIds.size,
        toggleBookmark,
        isBookmarked,
        fetchBookmarks,
      }}
    >
      {children}
    </BookmarkContext.Provider>
  );
};

export const useBookmarks = () => useContext(BookmarkContext);

