
interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

class AIService {
  private apiKey = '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';
  private baseUrl = 'https://openrouter.ai/api/v1';

  async sendMessage(messages: ChatMessage[], context?: string): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'Oros Laundry Platform'
        },
        body: JSON.stringify({
          model: 'gpt-4.1-2025-04-14',
          messages: [
            {
              role: 'system',
              content: context || 'You are an AI assistant for Oros, a professional laundry service platform in Kenya. Help users with their questions about laundry services, orders, and platform features.'
            },
            ...messages
          ],
          temperature: 0.7,
          max_tokens: 1000
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'Sorry, I could not process your request.';
    } catch (error) {
      console.error('AI Service Error:', error);
      return 'I apologize, but I am currently unable to respond. Please try again later.';
    }
  }

  async findNearestRiders(providerLocation: { lat: number; lng: number }, orderDetails: any) {
    const context = `You are helping to find the nearest available riders for a laundry pickup. 
    Provider location: ${providerLocation.lat}, ${providerLocation.lng}
    Order details: ${JSON.stringify(orderDetails)}
    
    Respond with a notification message for riders about this new pickup opportunity.`;

    const message = await this.sendMessage([
      {
        role: 'user',
        content: `New laundry pickup available: ${orderDetails.service} from ${orderDetails.customerName}. Location: ${orderDetails.pickupAddress}. Payment: ${orderDetails.amount} KES.`
      }
    ], context);

    return message;
  }

  async moderateChat(message: string, participants: string[]): Promise<{ approved: boolean; reason?: string }> {
    const context = `You are a chat moderator for Oros laundry platform. Check if this message is appropriate for business communication between customers and service providers. Look for inappropriate content, scams, or policy violations.`;

    const response = await this.sendMessage([
      {
        role: 'user',
        content: `Please moderate this message: "${message}" - Participants: ${participants.join(', ')}. Respond with either "APPROVED" or "REJECTED: [reason]"`
      }
    ], context);

    const approved = response.toLowerCase().includes('approved');
    const reason = response.includes('REJECTED:') ? response.split('REJECTED:')[1]?.trim() : undefined;

    return { approved, reason };
  }
}

export const aiService = new AIService();
