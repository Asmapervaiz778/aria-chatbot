# Supabase Edge Function Setup

## Step 1: Install Supabase CLI

```bash
npm install -g supabase
```

or 

```bash
brew install supabase/tap/supabase
```

## Step 2: Link Your Supabase Project

In your project folder, run:

```bash
supabase link --project-ref vzighnloimgnxoqgooud
```

(Use your project reference from Supabase dashboard)

## Step 3: Add GEMINI_API_KEY to Supabase Secrets

```bash
supabase secrets set GEMINI_API_KEY=AIzaSyBfNnjlGXQKhiG9wAnJ9hM8S9evz-NGafQ
```

**⚠️ IMPORTANT:** Replace the API key above with your actual Google Gemini API key.

## Step 4: Deploy the Edge Function

```bash
supabase functions deploy gemini-chat
```

## Step 5: Update Your Frontend (Already Done!)

Your frontend is already configured to call the Edge Function. The app will now:
- ✅ Keep your API key secure (server-side only)
- ✅ Handle rate limiting better
- ✅ Have better error handling
- ✅ Support conversation history

## Testing

1. Go to your Supabase dashboard → Functions → gemini-chat
2. Click "Test" to verify it's working
3. Try sending a message in your chat app

## Security Note

- Your Gemini API key is now stored securely in Supabase secrets
- You can remove the `VITE_GEMINI_API_KEY` from your `.env` file
- Secrets are only accessible from your Edge Functions, not from the browser
