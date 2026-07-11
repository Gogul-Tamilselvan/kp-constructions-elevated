-- SEO Settings Table
CREATE TABLE IF NOT EXISTS seo_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_route text UNIQUE NOT NULL,
  meta_title text,
  meta_description text,
  meta_keywords text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Location SEO Pages Table
CREATE TABLE IF NOT EXISTS location_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  location_name text NOT NULL,
  meta_title text,
  meta_description text,
  content_body text,
  created_at timestamp with time zone DEFAULT now()
);

-- Gallery Table
CREATE TABLE IF NOT EXISTS gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  image_url text NOT NULL,
  category text,
  created_at timestamp with time zone DEFAULT now()
);

-- Projects Table (Ongoing & Completed)
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  location text NOT NULL,
  area text,
  status text NOT NULL CHECK (status IN ('ongoing', 'completed')),
  progress integer DEFAULT 0, -- For ongoing
  year text, -- For completed
  type text NOT NULL,
  image_url text,
  created_at timestamp with time zone DEFAULT now()
);

-- Blogs Table
CREATE TABLE IF NOT EXISTS blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  category text,
  read_time text,
  excerpt text,
  content text,
  image_url text,
  created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS
ALTER TABLE seo_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE location_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

-- Create Policies (Public Read)
CREATE POLICY "Public can view seo_settings" ON seo_settings FOR SELECT USING (true);
CREATE POLICY "Public can view location_pages" ON location_pages FOR SELECT USING (true);
CREATE POLICY "Public can view gallery" ON gallery FOR SELECT USING (true);
CREATE POLICY "Public can view projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Public can view blogs" ON blogs FOR SELECT USING (true);

-- Create Policies (Allow all for development, usually restricted to admin later)
CREATE POLICY "Allow all operations for everyone" ON seo_settings FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations for everyone" ON location_pages FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations for everyone" ON gallery FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations for everyone" ON projects FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations for everyone" ON blogs FOR ALL USING (true) WITH CHECK (true);
