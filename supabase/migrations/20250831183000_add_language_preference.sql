-- Add language preference field to profiles table
ALTER TABLE public.profiles 
ADD COLUMN language_preference TEXT NOT NULL DEFAULT 'en' CHECK (language_preference IN ('en', 'km', 'ne'));

-- Update the handle_new_user function to include language preference
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER 
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name, email, role, language_preference)
  VALUES (
    NEW.id, 
    COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email),
    NEW.email,
    'user'::app_role,  -- Always default to 'user', admins can promote later
    COALESCE(NEW.raw_user_meta_data->>'language_preference', 'en')::TEXT
  );
  RETURN NEW;
END;
$$;

-- Create function to update user language preference
CREATE OR REPLACE FUNCTION public.update_user_language(user_uuid UUID, new_language TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  UPDATE public.profiles 
  SET language_preference = new_language, updated_at = now()
  WHERE user_id = user_uuid;
  
  RETURN FOUND;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to get user language preference
CREATE OR REPLACE FUNCTION public.get_user_language(user_uuid UUID DEFAULT auth.uid())
RETURNS TEXT AS $$
  SELECT language_preference FROM public.profiles WHERE user_id = user_uuid;
$$ LANGUAGE SQL SECURITY DEFINER STABLE;


