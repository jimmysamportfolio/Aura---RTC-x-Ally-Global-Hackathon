-- Create project_files table for file access management
CREATE TABLE public.project_files (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  filename TEXT NOT NULL,
  file_path TEXT NOT NULL,
  project_name TEXT NOT NULL,
  created_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create project_file_access table for user access control
CREATE TABLE public.project_file_access (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  file_id UUID NOT NULL REFERENCES public.project_files(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  granted_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(file_id, user_id)
);

-- Enable RLS on both tables
ALTER TABLE public.project_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_file_access ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check if user is admin
CREATE OR REPLACE FUNCTION public.is_admin(check_user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE user_id = check_user_id AND role = 'admin'
  );
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- Create security definer function to check if user can access file
CREATE OR REPLACE FUNCTION public.can_access_file(file_id UUID, check_user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    -- User created the file
    SELECT 1 FROM public.project_files 
    WHERE id = file_id AND created_by = check_user_id
  ) OR EXISTS (
    -- User has been granted access
    SELECT 1 FROM public.project_file_access 
    WHERE project_file_access.file_id = can_access_file.file_id AND user_id = check_user_id
  ) OR public.is_admin(check_user_id);
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- Policies for project_files
CREATE POLICY "Admins can view all files" 
ON public.project_files 
FOR SELECT 
USING (public.is_admin());

CREATE POLICY "Users can view files they have access to" 
ON public.project_files 
FOR SELECT 
USING (
  created_by = auth.uid() OR 
  EXISTS (
    SELECT 1 FROM public.project_file_access 
    WHERE file_id = id AND user_id = auth.uid()
  )
);

CREATE POLICY "Authenticated users can create files" 
ON public.project_files 
FOR INSERT 
WITH CHECK (auth.uid() = created_by);

CREATE POLICY "File creators and admins can update files" 
ON public.project_files 
FOR UPDATE 
USING (created_by = auth.uid() OR public.is_admin());

CREATE POLICY "File creators and admins can delete files" 
ON public.project_files 
FOR DELETE 
USING (created_by = auth.uid() OR public.is_admin());

-- Policies for project_file_access
CREATE POLICY "Users can view their own access grants" 
ON public.project_file_access 
FOR SELECT 
USING (user_id = auth.uid() OR public.is_admin());

CREATE POLICY "File creators and admins can grant access" 
ON public.project_file_access 
FOR INSERT 
WITH CHECK (
  public.is_admin() OR 
  EXISTS (
    SELECT 1 FROM public.project_files 
    WHERE id = file_id AND created_by = auth.uid()
  )
);

CREATE POLICY "Admins and grantors can revoke access" 
ON public.project_file_access 
FOR DELETE 
USING (granted_by = auth.uid() OR public.is_admin());

-- Add triggers for updated_at
CREATE TRIGGER update_project_files_updated_at
BEFORE UPDATE ON public.project_files
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Update handle_new_user function to set default role properly
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER 
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name, email, role)
  VALUES (
    NEW.id, 
    COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email),
    NEW.email,
    'user'::app_role  -- Always default to 'user', admins can promote later
  );
  RETURN NEW;
END;
$$;