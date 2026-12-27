import { useState, useEffect } from 'react';

const STORAGE_KEY = 'evolve-2027-activities';

export default function useActivities() {

  const [records, setRecords] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(records)
    );
  }, [records]);

  function toggleActivity(date, activityId) {

    setRecords(previous => {

      const dayActivities = previous[date] || [];

      const completed = dayActivities.includes(activityId);

      const updated = completed
        ? dayActivities.filter(id => id !== activityId)
        : [...dayActivities, activityId];

      return {
        ...previous,
        [date]: updated
      };

    });

  }

  return {
    records,
    toggleActivity
  };
}