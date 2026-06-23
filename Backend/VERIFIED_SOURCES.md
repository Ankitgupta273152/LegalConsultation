# Verified Sources & Data Reference

## Legal Domains
- Civil Law, Criminal Law, Family Law, Corporate Law, Property Law, Employment Law
- Source: Bar Council of India official classifications

## Specialization Sample Data
When testing, use these real-world specializations:
- "Civil Law" - Property disputes, torts, contracts
- "Criminal Law" - Bail, defense, trials
- "Family Law" - Divorce, custody, inheritance
- "Corporate Law" - Company formation, mergers, compliance
- "Property Law" - Sale deeds, lease, encroachment

## Cloudinary Setup
1. Create free account at https://cloudinary.com
2. Go to Dashboard → copy cloud_name, api_key, api_secret
3. Paste into Backend/.env
4. Lawyers can upload docs to Cloudinary, copy URL, paste in dashboard

## Seeding Test Data (optional)
You can create an admin user by registering with role: 'admin' via the API directly:
POST /api/auth/register
{
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "admin123",
  "role": "admin"
}
