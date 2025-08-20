import { supabase } from './supabase';

/**
 * 用户偏好设置管理
 * 处理selectedHour等用户个性化数据的云端存储
 */

// 获取用户偏好设置
export const getUserPreferences = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 表示没有找到记录
      throw error;
    }

    return data;
  } catch (error) {
    console.error('获取用户偏好设置失败:', error);
    return null;
  }
};

// 保存用户偏好设置
export const saveUserPreferences = async (userId, preferences) => {
  try {
    const { data, error } = await supabase
      .from('user_preferences')
      .upsert({
        user_id: userId,
        selected_hours: preferences.selectedHours,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id'
      });

    if (error) {
      throw error;
    }

    return data;
  } catch (error) {
    console.error('保存用户偏好设置失败:', error);
    throw error;
  }
};

// 更新selectedHour
export const updateSelectedHours = async (userId, selectedHours) => {
  try {
    const preferences = { selectedHours };
    return await saveUserPreferences(userId, preferences);
  } catch (error) {
    console.error('更新selectedHour失败:', error);
    throw error;
  }
};

// 从localStorage迁移数据到Supabase
export const migrateLocalStorageToSupabase = async (userId) => {
  try {
    // 检查localStorage中是否有数据
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedHours = window.localStorage.getItem('selectedHour');
      if (savedHours) {
        const selectedHours = JSON.parse(savedHours);
        
        // 检查云端是否已有数据
        const existingPreferences = await getUserPreferences(userId);
        
        if (!existingPreferences) {
          // 如果云端没有数据，则迁移localStorage数据
          await updateSelectedHours(userId, selectedHours);
          console.log('成功迁移localStorage数据到Supabase');
          return selectedHours;
        } else {
          // 如果云端已有数据，返回云端数据
          return existingPreferences.selected_hours;
        }
      }
    }
    
    // 如果localStorage没有数据，检查云端数据
    const cloudPreferences = await getUserPreferences(userId);
    return cloudPreferences ? cloudPreferences.selected_hours : ["06:00", "21:00"];
  } catch (error) {
    console.error('迁移数据失败:', error);
    // 如果迁移失败，返回默认值
    return ["06:00", "21:00"];
  }
};

// 同步selectedHour到localStorage（作为备份）
export const syncToLocalStorage = (selectedHours) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('selectedHour', JSON.stringify(selectedHours));
    }
  } catch (error) {
    console.error('同步到localStorage失败:', error);
  }
};