-- ============================================
-- Cyber Dashboard - Supabase Schema
-- ============================================

-- 1. PROFILES (extends auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  username TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can update profiles"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- 2. MUNICIPALITIES
CREATE TABLE public.municipalities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  mayor_name TEXT,
  mayor_phone TEXT,
  deputy1_name TEXT,
  deputy1_phone TEXT,
  deputy2_name TEXT,
  deputy2_phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.municipalities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view municipalities"
  ON public.municipalities FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can insert municipalities"
  ON public.municipalities FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can update municipalities"
  ON public.municipalities FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can delete municipalities"
  ON public.municipalities FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- 3. REPORTS
CREATE TABLE public.reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  municipality_id UUID REFERENCES public.municipalities ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  author TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view reports"
  ON public.reports FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can insert reports"
  ON public.reports FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can update reports"
  ON public.reports FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can delete reports"
  ON public.reports FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- 4. REPORT FILES
CREATE TABLE public.report_files (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  report_id UUID REFERENCES public.reports ON DELETE CASCADE NOT NULL,
  file_name TEXT,
  file_type TEXT,
  file_url TEXT,
  file_size INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.report_files ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view files"
  ON public.report_files FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can insert files"
  ON public.report_files FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can delete files"
  ON public.report_files FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- 5. SHIFTS
CREATE TABLE public.shifts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date DATE NOT NULL,
  shift_type TEXT CHECK (shift_type IN ('morning', 'evening', 'night')) NOT NULL,
  employee_name TEXT NOT NULL,
  employee_role TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.shifts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view shifts"
  ON public.shifts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage shifts"
  ON public.shifts FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can update shifts"
  ON public.shifts FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can delete shifts"
  ON public.shifts FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- 6. SAMOOD METRICS (monthly overall)
CREATE TABLE public.samood_metrics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  month_key TEXT NOT NULL UNIQUE,
  overall_percent NUMERIC,
  target_percent NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.samood_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view samood metrics"
  ON public.samood_metrics FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage samood metrics"
  ON public.samood_metrics FOR ALL
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- 7. SAMOOD DOMAINS
CREATE TABLE public.samood_domains (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  month_key TEXT NOT NULL,
  name TEXT NOT NULL,
  value NUMERIC,
  target NUMERIC,
  status TEXT,
  status_text TEXT
);

ALTER TABLE public.samood_domains ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view samood domains"
  ON public.samood_domains FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage samood domains"
  ON public.samood_domains FOR ALL
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- 8. SAMOOD PIE DATA
CREATE TABLE public.samood_pie_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  month_key TEXT NOT NULL,
  name TEXT NOT NULL,
  value NUMERIC,
  color TEXT
);

ALTER TABLE public.samood_pie_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view samood pie data"
  ON public.samood_pie_data FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage samood pie data"
  ON public.samood_pie_data FOR ALL
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- ============================================
-- Functions & Triggers
-- ============================================

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', NEW.email),
    'user'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- Seed Data
-- ============================================

-- Municipalities
INSERT INTO public.municipalities (id, name, mayor_name, mayor_phone, deputy1_name, deputy1_phone, deputy2_name, deputy2_phone) VALUES
  ('a1000001-0000-0000-0000-000000000001', 'بلدية الصداوي', 'نايف صعفق الدويش', '0554235523', 'عبد العزيز بن مطلق الجبعاء', '0507939939', 'عماش بن عبد الله الجبعاء', '0500555125'),
  ('a1000001-0000-0000-0000-000000000002', 'بلدية القيصومة', 'محمد مصبح الظفيري', '0506599842', 'محمد البشري العنزي', '0530179099', 'مشعل فلاح المطيري', '0555959190'),
  ('a1000001-0000-0000-0000-000000000003', 'بلدية الذيبية', 'خالد عبد الله الحربي', '0504888071', 'سلمان بن عشوان', '0508888423', 'فلاح صياف المطيري', '0509691085'),
  ('a1000001-0000-0000-0000-000000000004', 'بلدية السعيرة', 'عبد الله محمد المطيري', '0591161186', 'محمد مقبول العازمي', '0543332400', 'ماجد غزاي الرحيمي', '058115511'),
  ('a1000001-0000-0000-0000-000000000005', 'بلدية شرق', 'محمد مهاوش', '0555709569', 'نواف عبيد المطيري', '0555949595', 'سعود الحسيني', '0561303331'),
  ('a1000001-0000-0000-0000-000000000006', 'بلدية غرب', 'محمد معجب', '0502777355', 'بدر الحربي', '0505910818', 'فيصل المسعر', '0568899929'),
  ('a1000001-0000-0000-0000-000000000007', 'بلدية جنوب', 'شاتي مطيران الشمري', '0500397526', 'سعود شحاذ الظفيري', '0595055593', 'خالد حطاب المطيري', '0557905579')
ON CONFLICT (id) DO NOTHING;

-- Samood Metrics
INSERT INTO public.samood_metrics (month_key, overall_percent, target_percent) VALUES
  ('2026-01', 25, 30),
  ('2026-02', 35, 40),
  ('2026-03', 45, 50),
  ('2026-04', 54, 55),
  ('2026-05', 57, 60)
ON CONFLICT (month_key) DO NOTHING;
