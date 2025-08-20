import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  getUserPreferences,
  updateSelectedHours,
  migrateLocalStorageToSupabase,
  syncToLocalStorage
} from '../lib/userPreferences';

/**
 * 自定义Hook：管理selectedHour状态和云端同步
 */
export const useSelectedHour = () => {
  const { user } = useAuth();
  const [selectedHour, setSelectedHour] = useState(["06:00", "21:00"]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 初始化selectedHour数据
  useEffect(() => {
    const initializeSelectedHour = async () => {
      setIsLoading(true);
      setError(null);

      try {
        if (user) {
          // 用户已登录，从云端获取或迁移数据
          const hours = await migrateLocalStorageToSupabase(user.id);
          setSelectedHour(hours);
          // 同步到localStorage作为备份
          syncToLocalStorage(hours);
        } else {
          // 用户未登录，从localStorage读取
          if (typeof window !== 'undefined' && window.localStorage) {
            const savedHours = window.localStorage.getItem('selectedHour');
            if (savedHours) {
              setSelectedHour(JSON.parse(savedHours));
            }
          }
        }
      } catch (err) {
        console.error('初始化selectedHour失败:', err);
        setError(err.message);
        // 使用默认值
        setSelectedHour(["06:00", "21:00"]);
      } finally {
        setIsLoading(false);
      }
    };

    initializeSelectedHour();
  }, [user]);

  // 更新selectedHour
  const updateSelectedHour = async (newHours) => {
    try {
      setSelectedHour(newHours);
      
      if (user) {
        // 用户已登录，保存到云端
        await updateSelectedHours(user.id, newHours);
      }
      
      // 同步到localStorage
      syncToLocalStorage(newHours);
      
      setError(null);
    } catch (err) {
      console.error('更新selectedHour失败:', err);
      setError(err.message);
      // 如果云端保存失败，至少保证localStorage有数据
      syncToLocalStorage(newHours);
    }
  };

  // 手动同步云端数据
  const syncFromCloud = async () => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      const preferences = await getUserPreferences(user.id);
      if (preferences && preferences.selected_hours) {
        setSelectedHour(preferences.selected_hours);
        syncToLocalStorage(preferences.selected_hours);
      }
      setError(null);
    } catch (err) {
      console.error('同步云端数据失败:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    selectedHour,
    updateSelectedHour,
    syncFromCloud,
    isLoading,
    error,
    isCloudSyncEnabled: !!user
  };
};