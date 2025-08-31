-- Fix security definer functions to have proper search paths
CREATE OR REPLACE FUNCTION public.is_admin(check_user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN 
LANGUAGE SQL 
SECURITY DEFINER 
STABLE
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE user_id = check_user_id AND role = 'admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.can_access_file(file_id UUID, check_user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN 
LANGUAGE SQL 
SECURITY DEFINER 
STABLE
SET search_path = public
AS $$
  SELECT EXISTS (
    -- User created the file
    SELECT 1 FROM public.project_files 
    WHERE id = file_id AND created_by = check_user_id
  ) OR EXISTS (
    -- User has been granted access
    SELECT 1 FROM public.project_file_access 
    WHERE project_file_access.file_id = can_access_file.file_id AND user_id = check_user_id
  ) OR public.is_admin(check_user_id);
$$;