import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = '@user_list';

export const saveUser = async (newUser) => {
  try {
    // Get existing users from storage
    const existingUsers = await AsyncStorage.getItem(USERS_KEY);
    let users = existingUsers ? JSON.parse(existingUsers) : [];

    // Check for duplicates (optional)
    const alreadyExists = users.find(u => u.email === newUser.email);
    if (alreadyExists) {
      return { success: false, message: 'User already exists!' };
    }

    // Add new user
    users.push(newUser);

    // Save updated list
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true };
  } catch (e) {
    console.error('Failed to save user:', e);
    return { success: false, message: 'Error saving user.' };
  }
};

export const getAllUsers = async () => {
  try {
    const data = await AsyncStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to load users:', e);
    return [];
  }
};

export const clearAllUsers = async () => {
  try {
    await AsyncStorage.removeItem(USERS_KEY);
    console.log('All users cleared.');
  } catch (e) {
    console.error('Failed to clear users:', e);
  }
};


/* export const appData = [
  
    {
      fname:'John',
      surname: 'Price',
      email: 'john.price@gmail.com',
      password: 'JohPri2025',
    },

]; */
