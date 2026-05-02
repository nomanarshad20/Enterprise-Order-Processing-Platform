CREATE TABLE IF NOT EXISTS service_health_marker (id BIGSERIAL PRIMARY KEY, service_name VARCHAR(100), created_at TIMESTAMP DEFAULT now());
