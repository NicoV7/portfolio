-- Initialize database for portfolio application
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Analytics table for tracking page views and user interactions
CREATE TABLE IF NOT EXISTS analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_type VARCHAR(50) NOT NULL,
    page_path VARCHAR(255),
    user_agent TEXT,
    ip_address INET,
    session_id VARCHAR(255),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    metadata JSONB
);

-- Contact form submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_analytics_timestamp ON analytics (timestamp);
CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON analytics (event_type);
CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_submissions (status);
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON contact_submissions (created_at);

-- Insert sample data for development
INSERT INTO analytics (event_type, page_path, session_id, metadata) VALUES
    ('page_view', '/', 'dev-session-1', '{"browser": "Chrome", "device": "desktop"}'),
    ('page_view', '/about', 'dev-session-1', '{"browser": "Chrome", "device": "desktop"}'),
    ('page_view', '/projects', 'dev-session-2', '{"browser": "Firefox", "device": "mobile"}')
ON CONFLICT DO NOTHING;