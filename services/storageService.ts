import { InventoryItem, Recipe } from '../types';

const STORAGE_KEY_PANTRY = 'pantry_inventory_v1';
const STORAGE_KEY_SHOPPING = 'shopping_list_v1';
const STORAGE_KEY_PLAN = 'kitchen_master_plan_v1';

export const saveInventory = (inventory: InventoryItem[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY_PANTRY, JSON.stringify(inventory));
  } catch (error) {
    console.error('Failed to save inventory to local storage', error);
  }
};

export const loadInventory = (): InventoryItem[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_PANTRY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load inventory', error);
    return [];
  }
};

export const saveShoppingList = (items: InventoryItem[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY_SHOPPING, JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save shopping list', error);
  }
};

export const loadShoppingList = (): InventoryItem[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_SHOPPING);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load shopping list', error);
    return [];
  }
};

export const saveWeeklyPlan = (recipes: Recipe[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY_PLAN, JSON.stringify(recipes));
  } catch (error) {
    console.error('Failed to save weekly plan', error);
  }
};

export const loadWeeklyPlan = (): Recipe[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_PLAN);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load weekly plan', error);
    return [];
  }
};