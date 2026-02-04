import { useState, useCallback } from 'react';
import { usersAPI } from '../utils/api';
import { useAuth } from './useAuth';

export const useCustomization = (initialCustomization = null) => {
  const { updateUser } = useAuth();
  const [customization, setCustomization] = useState(initialCustomization);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const updateCustomization = useCallback((updates) => {
    setCustomization((prev) => ({
      ...prev,
      ...updates,
    }));
  }, []);

  const updateCursorTrail = useCallback((updates) => {
    setCustomization((prev) => ({
      ...prev,
      cursorTrail: {
        ...prev?.cursorTrail,
        ...updates,
      },
    }));
  }, []);

  const updateMusic = useCallback((updates) => {
    setCustomization((prev) => ({
      ...prev,
      music: {
        ...prev?.music,
        ...updates,
      },
    }));
  }, []);

  const saveCustomization = useCallback(async () => {
    try {
      setSaving(true);
      setError(null);

      const response = await usersAPI.updateCustomization(customization);
      updateUser({ customization: response.data.customization });

      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to save customization';
      setError(message);
      return { success: false, error: message };
    } finally {
      setSaving(false);
    }
  }, [customization, updateUser]);

  const resetCustomization = useCallback((defaultCustomization) => {
    setCustomization(defaultCustomization);
    setError(null);
  }, []);

  return {
    customization,
    setCustomization,
    updateCustomization,
    updateCursorTrail,
    updateMusic,
    saveCustomization,
    resetCustomization,
    saving,
    error,
  };
};
