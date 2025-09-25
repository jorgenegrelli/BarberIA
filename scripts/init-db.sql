-- Create database if it doesn't exist
-- PostgreSQL automatically uses the POSTGRES_DB environment variable

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create indexes for performance
-- These will be created by Prisma migrations, but we ensure they exist