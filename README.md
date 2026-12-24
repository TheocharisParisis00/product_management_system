# 📦 Product Inventory Dashboard

A responsive web app for managing a product inventory, built with plain HTML, CSS and JavaScript. No frameworks or libraries.

**[Live demo](https://theocharisparisis00.github.io/product_management_system/)**

![alt text](<Screenshot 2026-12-24 at 3.01.29 PM.png>)

## Features

- Add, edit and delete products, with a confirmation before deleting
- Search by name, filter by category and stock status, and sort the list
- Summary of product count, inventory value and out-of-stock items
- Data saved in the browser with `localStorage`
- Responsive layout: two columns on desktop, product cards on phones

## Built with

- HTML5
- CSS3 (Grid, custom properties, media queries)
- Vanilla JavaScript

## Run it locally

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   ```
2. Open `index.html` in your browser. There is nothing to install.

## What I practised

- Working with arrays using `filter`, `map`, `reduce` and `sort`
- Creating page elements with JavaScript
- Using `textContent` so user input is never run as HTML
- Deriving stock status from quantity, so the two always match

## Possible improvements

- Split the JavaScript into modules
- Add automated tests
- Export products to a CSV file
