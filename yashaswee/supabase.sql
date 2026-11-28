-- =====================================================
-- Supabase Database Schema Migration
-- Portfolio Database Initialization
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable PostGIS if needed (optional, for location data)
-- CREATE EXTENSION IF NOT EXISTS "postgis";

-- =====================================================
-- ENUMS
-- =====================================================

-- Media type enum
CREATE TYPE media_type AS ENUM ('image', 'video');

-- Social platform enum
CREATE TYPE social_platform AS ENUM ('linkedin', 'github', 'email', 'phone', 'website', 'medium');

-- Theme enum
CREATE TYPE theme_type AS ENUM ('light', 'dark', 'system');

-- =====================================================
-- SUPPORTING TABLES (Normalized)
-- =====================================================

-- Organizations table (for certifications, education, positions, etc.)
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL UNIQUE,
  logo VARCHAR(255),
  description TEXT,
  website VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories table (for achievements, gallery, hero, etc.)
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- PERSON & CONFIG TABLES
-- =====================================================

-- Software engineer profile
CREATE TABLE person (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  full_name VARCHAR(200) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(50),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  zip VARCHAR(20),
  country VARCHAR(100),
  bio TEXT,
  image VARCHAR(500),
  designation VARCHAR(255),
  department VARCHAR(255),
  university VARCHAR(255),
  location VARCHAR(255),
  featured_image VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Social links for person
CREATE TABLE social_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  person_id UUID NOT NULL REFERENCES person(id) ON DELETE CASCADE,
  platform social_platform NOT NULL,
  href VARCHAR(500) NOT NULL,
  label VARCHAR(100) NOT NULL,
  description TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(person_id, platform)
);

-- Site configuration
CREATE TABLE site_config (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  url VARCHAR(500),
  image VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Site sections configuration (stored as JSONB for flexibility)
CREATE TABLE site_sections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  site_config_id UUID NOT NULL REFERENCES site_config(id) ON DELETE CASCADE,
  section_key VARCHAR(100) NOT NULL,
  title VARCHAR(255),
  description TEXT,
  config JSONB, -- Stores icon, links, buttons, etc.
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(site_config_id, section_key)
);

-- CTA (Call to Action) configuration
CREATE TABLE cta (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255),
  description TEXT,
  button_text VARCHAR(100),
  button_url VARCHAR(500),
  items TEXT[], -- Array of items
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Audio configuration
CREATE TABLE audio_config (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL UNIQUE,
  data TEXT NOT NULL, -- base64 data URL
  duration INTEGER, -- in milliseconds
  volume DECIMAL(3,2) CHECK (volume >= 0.0 AND volume <= 1.0),
  loop BOOLEAN DEFAULT false,
  preload BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- CONTENT TABLES
-- =====================================================

-- Achievements
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  type media_type,
  asset_url VARCHAR(1000),
  thumbnail_url VARCHAR(1000),
  url VARCHAR(1000) NOT NULL,
  image VARCHAR(255), -- Deprecated, kept for backward compatibility
  number VARCHAR(100),
  date VARCHAR(100),
  status VARCHAR(100),
  category_id UUID REFERENCES categories(id),
  category VARCHAR(100), -- Denormalized for quick access
  rank INTEGER,
  cash_prize DECIMAL(12,2) DEFAULT 0,
  currency VARCHAR(10) DEFAULT 'INR',
  icon VARCHAR(100),
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Badges
CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  image VARCHAR(255) NOT NULL,
  platform VARCHAR(100) NOT NULL,
  issue_date DATE NOT NULL,
  class_name VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Certifications
CREATE TABLE certifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT,
  image VARCHAR(255) NOT NULL,
  organization_id UUID REFERENCES organizations(id),
  organization VARCHAR(255) NOT NULL, -- Denormalized
  logo VARCHAR(255),
  verification_url VARCHAR(1000) NOT NULL,
  date_of_completion VARCHAR(50) NOT NULL,
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Education
CREATE TABLE education (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT,
  organization_id UUID REFERENCES organizations(id),
  organization VARCHAR(255) NOT NULL, -- Denormalized
  icon VARCHAR(255),
  duration VARCHAR(100) NOT NULL,
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- FAQ
CREATE TABLE faqs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Gallery
CREATE TABLE gallery (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT,
  type media_type,
  asset_url VARCHAR(1000),
  thumbnail_url VARCHAR(1000),
  image VARCHAR(255), -- Deprecated
  href VARCHAR(1000),
  category_id UUID REFERENCES categories(id),
  category VARCHAR(100) NOT NULL, -- Denormalized
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Hero items
CREATE TABLE hero (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT,
  type media_type NOT NULL,
  asset_url VARCHAR(1000) NOT NULL,
  thumbnail_url VARCHAR(1000) NOT NULL,
  href VARCHAR(1000),
  category_id UUID REFERENCES categories(id),
  category VARCHAR(100) NOT NULL, -- Denormalized
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Related people (for highlights)
CREATE TABLE related_people (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  avatar VARCHAR(500),
  affiliation VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Highlights
CREATE TABLE highlights (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(500) NOT NULL,
  url VARCHAR(1000) NOT NULL,
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Highlight related people junction table
CREATE TABLE highlight_related (
  highlight_id UUID NOT NULL REFERENCES highlights(id) ON DELETE CASCADE,
  related_person_id UUID NOT NULL REFERENCES related_people(id) ON DELETE CASCADE,
  PRIMARY KEY (highlight_id, related_person_id)
);

-- Logos
CREATE TABLE logos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  description VARCHAR(255),
  image VARCHAR(255) NOT NULL,
  class_name VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Media/Press posts
CREATE TABLE media_press (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  summary TEXT NOT NULL,
  publisher VARCHAR(255) NOT NULL,
  publisher_logo VARCHAR(500),
  date DATE NOT NULL,
  author VARCHAR(255) NOT NULL,
  author_avatar VARCHAR(500),
  author_role VARCHAR(255),
  url VARCHAR(1000) NOT NULL,
  image VARCHAR(255) NOT NULL,
  tags TEXT[],
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Metrics (for positions of responsibility)
CREATE TABLE metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  value DECIMAL(12,2) NOT NULL,
  unit VARCHAR(50) NOT NULL,
  label VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Positions of Responsibility
CREATE TABLE positions_of_responsibility (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  content TEXT NOT NULL,
  image VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  organization_id UUID REFERENCES organizations(id),
  organization VARCHAR(255) NOT NULL, -- Denormalized
  logo VARCHAR(255),
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Position metrics junction table
CREATE TABLE position_metrics (
  position_id UUID NOT NULL REFERENCES positions_of_responsibility(id) ON DELETE CASCADE,
  metric_id UUID NOT NULL REFERENCES metrics(id) ON DELETE CASCADE,
  PRIMARY KEY (position_id, metric_id)
);

-- Project collaborators
CREATE TABLE project_collaborators (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  avatar VARCHAR(500),
  role VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Project technologies
CREATE TABLE project_technologies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  icon VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(name, icon)
);

-- Project components
CREATE TABLE project_components (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  image VARCHAR(500) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Project accordion sections
CREATE TABLE project_accordions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  tagline VARCHAR(500),
  image VARCHAR(500) NOT NULL,
  icon VARCHAR(500),
  type media_type,
  asset_url VARCHAR(1000),
  thumbnail_url VARCHAR(1000),
  video VARCHAR(500), -- Deprecated
  url VARCHAR(1000),
  link VARCHAR(1000),
  year VARCHAR(10) NOT NULL,
  status VARCHAR(100),
  user_count VARCHAR(50),
  progress INTEGER CHECK (progress >= 0 AND progress <= 100),
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Project collaborators junction table
CREATE TABLE project_project_collaborators (
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  collaborator_id UUID NOT NULL REFERENCES project_collaborators(id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, collaborator_id)
);

-- Project technologies junction table
CREATE TABLE project_project_technologies (
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  technology_id UUID NOT NULL REFERENCES project_technologies(id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, technology_id)
);

-- Project components junction table
CREATE TABLE project_project_components (
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  component_id UUID NOT NULL REFERENCES project_components(id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, component_id)
);

-- Project accordions junction table
CREATE TABLE project_project_accordions (
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  accordion_id UUID NOT NULL REFERENCES project_accordions(id) ON DELETE CASCADE,
  display_order INTEGER DEFAULT 0,
  PRIMARY KEY (project_id, accordion_id)
);

-- Statistics
CREATE TABLE statistics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  value DECIMAL(12,2) NOT NULL,
  prefix VARCHAR(50),
  unit VARCHAR(50) NOT NULL,
  label VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Technology stack
CREATE TABLE technologies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  icon VARCHAR(100) NOT NULL,
  label VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  href VARCHAR(1000) NOT NULL,
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Testimonials
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  image VARCHAR(500) NOT NULL,
  type VARCHAR(50),
  profile VARCHAR(1000),
  public BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Timeline buttons
CREATE TABLE timeline_buttons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  url VARCHAR(1000) NOT NULL,
  text VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Timeline entries
CREATE TABLE timeline (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  version VARCHAR(255) NOT NULL,
  date VARCHAR(100) NOT NULL,
  title VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  items TEXT[],
  image VARCHAR(500),
  button_id UUID REFERENCES timeline_buttons(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Footer sections
CREATE TABLE footer_sections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Footer links
CREATE TABLE footer_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  footer_section_id UUID NOT NULL REFERENCES footer_sections(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  href VARCHAR(1000) NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- INDEXES
-- =====================================================

-- Person indexes
CREATE INDEX idx_person_email ON person(email);
CREATE INDEX idx_social_links_person ON social_links(person_id);

-- Achievement indexes
CREATE INDEX idx_achievements_public ON achievements(public);
CREATE INDEX idx_achievements_featured ON achievements(featured);
CREATE INDEX idx_achievements_priority ON achievements(priority DESC);
CREATE INDEX idx_achievements_category ON achievements(category_id);

-- Certification indexes
CREATE INDEX idx_certifications_public ON certifications(public);
CREATE INDEX idx_certifications_featured ON certifications(featured);
CREATE INDEX idx_certifications_priority ON certifications(priority DESC);
CREATE INDEX idx_certifications_organization ON certifications(organization_id);

-- Education indexes
CREATE INDEX idx_education_public ON education(public);
CREATE INDEX idx_education_featured ON education(featured);
CREATE INDEX idx_education_priority ON education(priority DESC);

-- Gallery indexes
CREATE INDEX idx_gallery_public ON gallery(public);
CREATE INDEX idx_gallery_featured ON gallery(featured);
CREATE INDEX idx_gallery_priority ON gallery(priority DESC);
CREATE INDEX idx_gallery_category ON gallery(category_id);

-- Hero indexes
CREATE INDEX idx_hero_public ON hero(public);
CREATE INDEX idx_hero_featured ON hero(featured);
CREATE INDEX idx_hero_priority ON hero(priority DESC);

-- Project indexes
CREATE INDEX idx_projects_public ON projects(public);
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_projects_priority ON projects(priority DESC);
CREATE INDEX idx_projects_year ON projects(year);

-- Technology indexes
CREATE INDEX idx_technologies_public ON technologies(public);
CREATE INDEX idx_technologies_featured ON technologies(featured);
CREATE INDEX idx_technologies_priority ON technologies(priority DESC);

-- Testimonial indexes
CREATE INDEX idx_testimonials_public ON testimonials(public);
CREATE INDEX idx_testimonials_featured ON testimonials(featured);
CREATE INDEX idx_testimonials_priority ON testimonials(priority DESC);

-- Media press indexes
CREATE INDEX idx_media_press_public ON media_press(public);
CREATE INDEX idx_media_press_featured ON media_press(featured);
CREATE INDEX idx_media_press_priority ON media_press(priority DESC);
CREATE INDEX idx_media_press_date ON media_press(date DESC);

-- Position indexes
CREATE INDEX idx_positions_public ON positions_of_responsibility(public);
CREATE INDEX idx_positions_featured ON positions_of_responsibility(featured);
CREATE INDEX idx_positions_priority ON positions_of_responsibility(priority DESC);

-- Highlight indexes
CREATE INDEX idx_highlights_public ON highlights(public);
CREATE INDEX idx_highlights_featured ON highlights(featured);
CREATE INDEX idx_highlights_priority ON highlights(priority DESC);

-- =====================================================
-- TRIGGERS FOR UPDATED_AT
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
CREATE TRIGGER update_person_updated_at BEFORE UPDATE ON person
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_achievements_updated_at BEFORE UPDATE ON achievements
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_certifications_updated_at BEFORE UPDATE ON certifications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_education_updated_at BEFORE UPDATE ON education
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_gallery_updated_at BEFORE UPDATE ON gallery
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_hero_updated_at BEFORE UPDATE ON hero
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_highlights_updated_at BEFORE UPDATE ON highlights
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_media_press_updated_at BEFORE UPDATE ON media_press
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_positions_updated_at BEFORE UPDATE ON positions_of_responsibility
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_config_updated_at BEFORE UPDATE ON site_config
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_sections_updated_at BEFORE UPDATE ON site_sections
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_technologies_updated_at BEFORE UPDATE ON technologies
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_timeline_updated_at BEFORE UPDATE ON timeline
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cta_updated_at BEFORE UPDATE ON cta
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- ROW LEVEL SECURITY (RLS) - Optional
-- =====================================================

-- Enable RLS on all tables (uncomment if needed)
-- ALTER TABLE person ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE education ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
-- ... (add for other tables as needed)

-- Example RLS policy (adjust based on your auth requirements)
-- CREATE POLICY "Public data is viewable by everyone" ON achievements
--   FOR SELECT USING (public = true);

-- =====================================================
-- COMMENTS
-- =====================================================

COMMENT ON TABLE person IS 'Main software engineer profile information';
COMMENT ON TABLE achievements IS 'Achievements, awards, and recognitions';
COMMENT ON TABLE projects IS 'Software projects and work samples';
COMMENT ON TABLE certifications IS 'Professional certifications and credentials';
COMMENT ON TABLE education IS 'Educational background and qualifications';
COMMENT ON TABLE technologies IS 'Technology stack and skills';
COMMENT ON TABLE testimonials IS 'Testimonials and recommendations';
COMMENT ON TABLE gallery IS 'Gallery items and media';
COMMENT ON TABLE hero IS 'Hero section items';
COMMENT ON TABLE highlights IS 'Featured highlights and key accomplishments';
COMMENT ON TABLE media_press IS 'Media coverage and press mentions';
COMMENT ON TABLE positions_of_responsibility IS 'Leadership roles and positions';
COMMENT ON TABLE timeline IS 'Timeline entries and milestones';
COMMENT ON TABLE statistics IS 'Numerical statistics and metrics';
COMMENT ON TABLE badges IS 'Badges and platform achievements';
COMMENT ON TABLE logos IS 'Company and organization logos';
COMMENT ON TABLE faqs IS 'Frequently asked questions';

-- =====================================================
-- END OF MIGRATION
-- =====================================================

