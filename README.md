# FreshBite

FreshBite is a small recipe browsing app built with React and Vite. The idea is simple: open the app, explore meals from different cuisines, filter by category, search by name, and jump straight to a recipe source or cooking video when something looks good.

It uses data from the FreeAPI meals endpoint and presents it in a warm, food-inspired UI with loading states, empty states, and quick filtering so the experience feels polished instead of raw.

## What it does

- Fetches meal data from a public API
- Shows meals in responsive recipe cards
- Filters meals by category
- Lets you search meals by name
- Displays ingredients and cooking instructions
- Links out to YouTube videos or recipe sources when available
- Handles loading, error, and no-results states

## Tech stack

- React
- Vite
- Tailwind CSS v4

## A few implementation notes

- Category options are generated from the fetched meal data
- Search and category filters work together on the same list
- Ingredient chips expand when a recipe has a longer list
- Skeleton cards are shown while data is loading

## API used

Meal data comes from:
[https://api.freeapi.app/api/v1/public/meals](https://api.freeapi.app/api/v1/public/meals)

## Why this project exists

This project is mainly a frontend practice build. The focus was on creating something that feels lively and usable, not just technically functional. It is a simple app, but it tries to do the small things well.
