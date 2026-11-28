# 📦 Inventory Management System  

A simple, cross‑platform inventory manager that provides a clean web UI and a RESTful API for managing products, categories, stock levels, and suppliers.

## ✨ Features  
- **CRUD** for products, categories, suppliers, and stock entries  
- User authentication & **role‑based access** (admin, manager, viewer)  
- SQLite database (file‑based, no extra setup)  
- Responsive **Bootstrap** front‑end  
- Export inventory data to **CSV**  
- RESTful API for integration with other tools  

## 🛠️ Installation  

```bash
# Clone the repo
git clone https://github.com/your-username/inventory-management-system.git
cd inventory-management-system

# Install dependencies
npm install

# Run database migrations (creates SQLite file)
npm run migrate

# Start the server
npm start
```

The app will be available at `http://localhost:3000`.

## 🚀 Usage  

- Open the web UI in a browser and log in with the default admin credentials (`admin / admin123`).  
- Manage items via the **Dashboard**, **Products**, **Categories**, and **Suppliers** pages.  
- Use the API (e.g., `GET /api/products`) for programmatic access – see `api-docs.md` for full specs.

## 🤝 Contributing  

1. Fork the repository  
2. Create a feature branch (`git checkout -b feature/your-feature`)  
3. Commit your changes (`git commit -m "Add ..."`)  
4. Push to your fork (`git push origin feature/your-feature`)  
5. Open a Pull Request  

Please follow the existing code style and write tests for new functionality.

## 📄 License  

This project is licensed under the **MIT License** – see the `LICENSE` file for details.
