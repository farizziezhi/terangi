import { createClient } from '@/lib/supabase/client';
import type { ChatMessage } from '@/types';

export function createChatChannel(channelName: string) {
  const supabase = createClient();
  return supabase.channel(channelName, {
    config: { broadcast: { self: true } },
  });
}

export async function sendMessage(
  channel: ReturnType<typeof createChatChannel>,
  message: ChatMessage
) {
  await channel.send({
    type: 'broadcast',
    event: 'new_message',
    payload: message,
  });
}
