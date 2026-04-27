# UMix

AI-powered meal combo generator for UMass Amherst dining halls. Select a dining hall and meal period, and UMix scrapes the live menu and uses an LLM to suggest creative combinations built from items across different stations.

## Features

- Live menu scraping from all four UMass dining commons
- Meal period selection: Lunch, Dinner, Late Night (or auto-detected by time of day)
- Dietary restriction filtering: Vegan, Vegetarian, Gluten-Free, Halal, Kosher, Nut-Free, Dairy-Free
- AI-generated combo cards with station breakdown and assembly instructions

## Stack

- React + Vite
- Tailwind CSS
- Anthropic API for combo generation
- Vercel serverless function for menu scraping
- Cheerio for HTML parsing

## Dining halls

| Hall | URL |
|---|---|
| Hampshire | www.umassdining.com/locations-menus/hampshire/menu |
| Berkshire | www.umassdining.com/locations-menus/berkshire/menu |
| Franklin | www.umassdining.com/locations-menus/franklin/menu |
| Worcester | www.umassdining.com/locations-menus/worcester/menu |
