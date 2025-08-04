'use server';
import { getSafetySuggestions } from '@/ai/flows/safety-suggestions';

export async function getSafetySuggestionsAction(latitude: number, longitude: number) {
  try {
    const suggestions = await getSafetySuggestions({
      latitude,
      longitude,
      crowdSourceData: 'Some sample crowd-sourced data about safe and unsafe zones. For example: The park at 40.7128, -74.0060 is well-lit at night. The alley at 40.7130, -74.0050 is poorly lit and has reports of suspicious activity.',
    });
    return { success: true, data: suggestions };
  } catch (error) {
    console.error('Error getting safety suggestions:', error);
    return { success: false, error: 'Failed to get safety suggestions.' };
  }
}
